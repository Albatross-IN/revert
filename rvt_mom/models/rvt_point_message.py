"""The conversation on a point: the office and the agency write, send a photo or a voice note, as they
would on WhatsApp, and it stays on the point (owner's request, 30 Nov 2026)."""
import base64

from odoo import api, fields, models
from odoo.exceptions import UserError
from odoo.tools.mimetypes import guess_mimetype

from odoo.addons.rvt_base.photos import video_seconds, video_type

KINDS = [("text", "Text"), ("photo", "Photo"), ("voice", "Voice note"), ("video", "Video")]
MAX_BYTES = 12 * 1024 * 1024
MAX_VIDEO = 30 * 1024 * 1024  # a video made smaller on the phone is a few MB a minute


class RvtPointMessage(models.Model):
    _name = "rvt.point.message"
    _inherit = ["rvt.live.mixin"]
    _description = "Message on a point"
    _order = "id"

    point_id = fields.Many2one("rvt.point", required=True, ondelete="cascade", index=True)
    project_id = fields.Many2one(related="point_id.project_id", store=True, index=True)
    user_id = fields.Many2one("res.users", string="From (staff)", ondelete="set null",
                              help="Set when someone of the office wrote it.")
    partner_id = fields.Many2one("res.partner", string="From (agency)", ondelete="set null",
                                 help="Set when one of the agency's people wrote it.")
    kind = fields.Selection(KINDS, required=True, default="text")
    text = fields.Text()
    file = fields.Binary(attachment=True)
    mimetype = fields.Char()
    seconds = fields.Integer(help="Length of a voice note or a video.")
    poster = fields.Binary(attachment=True, help="The first frame of a video, shown before it plays.")
    size = fields.Integer(help="Bytes of the file as stored.")
    original_size = fields.Integer(help="Bytes the video had before the phone made it smaller.")

    @api.depends("user_id", "partner_id")
    def _compute_display_name(self):
        for message in self:
            message.display_name = message.user_id.name or message.partner_id.name or ""


class RvtPoint(models.Model):
    _inherit = "rvt.point"

    message_ids = fields.One2many("rvt.point.message", "point_id", string="Conversation")

    def rvt_say(self, text=None, kind="text", data=None, mimetype=None, seconds=0, person=None, poster=None, original_size=0):
        """One message on this point. ``person`` is the agency's contact when the agency writes; the
        signed-in staff member otherwise. ``data`` is the photo or the voice note, base64."""
        self.ensure_one()
        self.check_access("read")
        point = self.sudo()
        text = (text or "").strip()
        if kind not in dict(KINDS):
            raise UserError(self.env._("Unknown kind of message."))
        if person:
            if point.for_kind != "agency" or point.partner_id != person.commercial_partner_id:
                raise UserError(self.env._("This point is not yours."))
        else:
            self.env["project.project"]._rvt_check_staff()
        vals = {"point_id": point.id, "kind": kind, "text": text or False,
                "user_id": False if person else self.env.uid, "partner_id": person.id if person else False}
        if kind == "text":
            if not text:
                raise UserError(self.env._("Type the message."))
        else:
            if not data:
                raise UserError(self.env._("The photo or the voice note did not arrive. Try again."))
            raw = base64.b64decode(data) if isinstance(data, str) else data
            if len(raw) > (MAX_VIDEO if kind == "video" else MAX_BYTES):
                raise UserError(self.env._("That file is larger than %s MB.", 30 if kind == "video" else 12))
            mimetype = (mimetype or "").split(";")[0].strip().lower()
            if kind == "voice":
                if mimetype in ("video/webm", ""):
                    mimetype = "audio/webm"  # some phones' web views label a sound-only recording so
                if not mimetype.startswith("audio/"):
                    raise UserError(self.env._("A voice note must be a sound recording."))
            if kind == "video":
                mimetype = video_type(raw)
                if not mimetype:
                    raise UserError(self.env._("That file is not a video."))
            if kind == "photo":
                found = guess_mimetype(raw, default="image/jpeg")
                mimetype = found if found.startswith("image/") else "image/jpeg"
            vals.update({"file": base64.b64encode(raw).decode(), "mimetype": mimetype, "seconds": max(0, int(seconds or 0)),
                         "size": len(raw)})
            if kind == "video":
                vals.update({"seconds": video_seconds(raw) or vals["seconds"], "poster": poster or False,
                             "original_size": max(int(original_size or 0), 0) or len(raw)})
        message = self.env["rvt.point.message"].sudo().create(vals)
        point._rvt_tell_about_message(message)
        return message

    def _rvt_tell_about_message(self, message):
        """Hook (rvt_notify): the other side is told a message is waiting."""
        return
