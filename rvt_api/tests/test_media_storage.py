import base64

from odoo.exceptions import AccessError, UserError
from odoo.tests import tagged

from odoo.addons.rvt_mom.tests.common import PNG

from .common import PASSWORD, ApiCase

# the start of an MP4 file (enough for every check here; nothing plays it)
MP4 = base64.b64encode(b"\x00\x00\x00\x18ftypmp42\x00\x00\x00\x00mp42isom" + b"\x00" * 400).decode()

TOUR = """
(async () => {
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const q = s => document.querySelector(s);
    const click = (el, what) => { if (!el) throw new Error('nothing to click: ' + what); el.dispatchEvent(new MouseEvent('click', {bubbles: true})); };
    const until = async (test, what) => { for (let i = 0; i < 150; i++) { if (test()) return; await sleep(100); } throw new Error('timed out: ' + what); };
    try {
        click(q('[data-a="nav"][data-v="storage"]'), 'Storage in the bar');
        await until(() => q('[data-a="storageopen"][data-v="__PID__"]'), 'the site in Storage');
        click(q('[data-a="storageopen"][data-v="__PID__"]'), 'the site');
        await until(() => q('[data-a="storageall"][data-v="video"]'), 'the videos of the site');
        click(q('[data-a="storageall"][data-v="video"]'), 'choose all videos'); await sleep(200);
        click(q('[data-a="storagedel"]'), 'remove chosen'); await sleep(200);
        click(q('.ovl [data-a="dostoragedel"]'), 'confirm');
        await until(() => !q('[data-a="storageall"][data-v="video"]') && !q('.ovl'), 'the videos gone from the list');
        console.log('test successful');
    } catch (e) {
        console.error('storage tour: ' + e.message);
    }
})();
"""


@tagged("post_install", "-at_install")
class TestMediaStorage(ApiCase):
    """30 Nov 2026: a video wherever a photo goes, and Storage for owners and principal consultants."""

    def setUp(self):
        super().setUp()
        self.Desk = self.env["rvt.desk"]

    def op(self, user, name, args):
        return self.Desk.with_user(user).op(name, args)

    def add_video_point(self, text="Leak under the sink", video=MP4):
        got = self.op(self.coordinator, "add_point", {"pid": self.project.id, "kind": "agency", "party": "a%s" % self.ag_elec.id,
                                                      "text": text, "e": "e%s" % self.kitchen.id, "due": 3, "photo": video})
        return self.env["rvt.point"].browse(int(str(got["id"]).lstrip("pt")))

    def test_a_video_wherever_a_photo_goes(self):
        point = self.add_video_point()
        self.assertEqual((point.has_photo, point.photo_video), (True, "video/mp4"))
        row = next(p for p in self.Desk.with_user(self.coordinator).snapshot()["points"] if p["id"] == "pt%s" % point.id)
        self.assertEqual((row["pvid"], row["cvid"]), (True, False))
        # it is served as a video, whole, on the desk and in the app
        self.authenticate(self.coordinator.login, PASSWORD)
        desk = self.url_open("/rvt/desk/point/%s/photo?size=view" % point.id)
        self.assertEqual((desk.status_code, desk.headers["Content-Type"].split(";")[0]), (200, "video/mp4"))
        token = self.otp(self.elec_phone)["access_token"]
        app = self.get("/files/point/%s/photo?size=thumb" % point.id, token)
        self.assertEqual((app.status_code, app.headers["Content-Type"]), (200, "video/mp4"))
        self.assertEqual(app.content, base64.b64decode(MP4), "a video is never turned into a thumbnail")
        # the agency marks it done with a video of the finished work
        done = self.post("/agency/points/%s/done" % point.id, {"note": "fixed", "photo": MP4}, token)
        self.assertEqual(done.status_code, 200, done.text)
        self.assertEqual(point.close_photo_video, "video/mp4")
        # the MOM PDF cannot print a video: the line says there is one
        row = self.env["rvt.mom.report.mixin"]._rows(point)[0]
        self.assertEqual((row["photo"], row["video"]), (False, True))
        # a photo again is a photo
        point.sudo().photo = PNG
        self.assertFalse(point.photo_video)
        # a video in the conversation; a picture is not taken as a video
        said = self.post("/agency/points/%s/say" % point.id, {"kind": "video", "file": MP4, "file_poster": PNG, "file_orig": 10960240}, token)
        self.assertEqual(said.status_code, 200, said.text)
        self.assertEqual(point.message_ids[-1:].mapped("mimetype"), ["video/mp4"])
        # as on WhatsApp: its first frame shows before it plays, with its size, and the size before the phone made it smaller
        video_msg = point.message_ids[-1]
        self.assertEqual((bool(video_msg.poster), video_msg.size, video_msg.original_size), (True, len(base64.b64decode(MP4)), 10960240))
        frame = self.get("/files/pmsg/%s?poster=1" % video_msg.id, token)
        self.assertEqual((frame.status_code, frame.headers["Content-Type"]), (200, "image/jpeg"))
        row = next(r for r in self.Desk.with_user(self.coordinator).snapshot()["points"] if r["id"] == "pt%s" % point.id)
        self.assertEqual((row["msgs"][-1]["poster"], row["msgs"][-1]["orig"]), (True, 10960240))
        self.assertNotEqual(self.post("/agency/points/%s/say" % point.id, {"kind": "video", "file": PNG}, token).status_code, 200)
        heard = self.get("/files/pmsg/%s" % point.message_ids[-1].id, token)
        self.assertEqual((heard.status_code, heard.headers["Content-Type"]), (200, "video/mp4"))
        # a question on a drawing, with a video
        drawing = self.drawing("EL", "Electrical layout", "elec")
        self.release(drawing, [self.ag_elec])
        asked = self.post("/agency/drawings/%s/questions" % drawing.id, {"text": "Which board?", "photo": MP4}, token)
        self.assertEqual(asked.status_code, 200, asked.text)
        self.assertEqual(self.env["rvt.drawing.question"].browse(asked.json()["id"]).photo_video, "video/mp4")

    def test_storage_for_owners_and_principals(self):
        point = self.add_video_point()
        self.op(self.coordinator, "point_say", {"point": "pt%s" % point.id, "kind": "photo", "file": PNG, "text": "here"})
        for user in (self.designer, self.coordinator):
            with self.assertRaises(AccessError, msg="Storage is for owners and principal consultants"):
                self.op(user, "storage", {})
        summary = self.op(self.principal, "storage", {})
        row = next(p for p in summary["projects"] if p["id"] == self.project.id)
        self.assertGreater(row["k"]["video"], 0)
        self.assertGreater(row["k"]["photo"], 0)
        self.assertEqual(row["total"], sum(row["k"].values()))
        files = self.op(self.owner, "storage_files", {"project": self.project.id})["files"]
        video = next(f for f in files if f["k"] == "video")
        self.assertIn("Point %s" % point.number, video["what"])
        # an active site's files are only looked at
        with self.assertRaises(UserError):
            self.op(self.owner, "storage_free", {"project": self.project.id, "ids": [video["id"]]})
        self.project.sudo().rvt_completed = True
        chat_photo = next(f for f in files if f["k"] == "photo" and "message" in f["what"])
        freed = self.op(self.owner, "storage_free", {"project": self.project.id, "ids": [video["id"], chat_photo["id"]]})
        self.assertEqual(freed["count"], 2)
        self.assertGreater(freed["freed"], 0)
        self.assertEqual((point.has_photo, point.photo_video, point.text), (False, False, "Leak under the sink"), "the point stays, its video goes")
        self.assertFalse(point.message_ids.file)
        self.assertEqual(point.message_ids.text, "here")
        self.assertTrue(self.project.message_ids.filtered(lambda m: "freed" in (m.body or "")))
        left = self.op(self.owner, "storage_files", {"project": self.project.id})["files"]
        self.assertNotIn(video["id"], [f["id"] for f in left])
        # files of another site are not touched through this one
        with self.assertRaises(UserError):
            self.op(self.owner, "storage_free", {"project": self.project.id, "ids": [999999999]})

    def test_the_desk_storage_screen(self):
        self.add_video_point()
        self.project.sudo().rvt_completed = True
        self.principal.password = self.principal.login
        self.browser_js("/rvt/desk", TOUR.replace("__PID__", str(self.project.id)), ready="!!document.querySelector('.gnav')",
                        login=self.principal.login, timeout=120)
        files = self.op(self.owner, "storage_files", {"project": self.project.id})["files"]
        self.assertFalse([f for f in files if f["k"] == "video"], "the videos chosen on the desk are removed")
