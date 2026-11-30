"""Storage of each site (owner's request, 30 Nov 2026): what its photos, videos, voice notes, drawings and other
files take on the server, and freeing the space of a site that is completed. Only owners and principal
consultants see it. Freeing removes the files only; the points, messages, drawings and bills stay, and the
project's history records who freed how much."""
from odoo import api, models
from odoo.exceptions import AccessError, UserError

from .rvt_desk import _num

KINDS = ["photo", "video", "voice", "drawing", "bill", "file"]


def _mb(size):
    return "%.1f MB" % (size / 1048576.0)


class RvtDesk(models.AbstractModel):
    _inherit = "rvt.desk"

    # ------------------------------------------------------------------
    def _storage_check(self):
        user = self.env.user
        if not (user.has_group("base.group_system") or user.has_group("rvt_base.group_rvt_owner")
                or user.has_group("rvt_base.group_rvt_principal")):
            raise AccessError(self.env._("Storage is for owners and principal consultants."))

    def _storage_sources(self):
        """(model, binary field, path to the project, kind of a record, what to call the record). Hook."""
        _ = self.env._
        return [
            ("rvt.point", "photo", "project_id", lambda r: "video" if r.photo_video else "photo",
             lambda r: _("Point %(no)s%(room)s", no=r.number, room=" · " + r.entity_id.name if r.entity_id else "")),
            ("rvt.point", "close_photo", "project_id", lambda r: "video" if r.close_photo_video else "photo",
             lambda r: _("Point %(no)s · photo of the finished work", no=r.number)),
            ("rvt.point.message", "file", "project_id", lambda r: r.kind if r.kind in ("photo", "video", "voice") else "file",
             lambda r: _("Point %(no)s · message from %(who)s", no=r.point_id.number, who=r.user_id.name or r.partner_id.name or "")),
            ("rvt.drawing.question", "photo", "project_id", lambda r: "video" if r.photo_video else "photo",
             lambda r: _("%(sheet)s · question from %(who)s", sheet=r.drawing_id.sheet_no or r.drawing_id.name, who=r.partner_id.name or "")),
            ("rvt.drawing.revision", "file", "project_id", lambda r: "drawing",
             lambda r: _("%(sheet)s %(title)s · rev %(rev)s", sheet=r.drawing_id.sheet_no or "", title=r.drawing_id.name or "", rev=r.number)),
        ]

    def _storage_rows(self, projects):
        """Every stored file of these projects: (attachment, project id, kind, what)."""
        Att = self.env["ir.attachment"].sudo()
        rows = []
        for model, field, path, kind_of, what in self._storage_sources():
            if model not in self.env:
                continue
            records = self.env[model].sudo().with_context(active_test=False).search([(path, "in", projects.ids)])
            if not records:
                continue
            by_id = {r.id: r for r in records}
            for att in Att.search([("res_model", "=", model), ("res_field", "=", field), ("res_id", "in", records.ids)]):
                record = by_id.get(att.res_id)
                if record:
                    rows.append((att, record.mapped(path).id, kind_of(record), what(record)))
        # files attached by hand to the project or to its tasks (the earlier way of working)
        tasks = self.env["project.task"].sudo().with_context(active_test=False).search([("project_id", "in", projects.ids)])
        task_project = {t.id: t.project_id.id for t in tasks}
        for att in Att.search(["|", "&", ("res_model", "=", "project.task"), ("res_id", "in", tasks.ids),
                               "&", ("res_model", "=", "project.project"), ("res_id", "in", projects.ids),
                               ("res_field", "=", False)]):
            pid = att.res_id if att.res_model == "project.project" else task_project.get(att.res_id)
            if pid:
                rows.append((att, pid, "file", att.name or ""))
        return rows

    # ------------------------------------------------------------------
    def _op_storage(self, a):
        """What each site takes, by kind of file, largest first."""
        self._storage_check()
        projects = self.env["project.project"].sudo().with_context(active_test=False).search([])
        totals = {p.id: dict.fromkeys(KINDS, 0) for p in projects}
        counts = {p.id: 0 for p in projects}
        for att, pid, kind, _what in self._storage_rows(projects):
            totals[pid][kind] = totals[pid].get(kind, 0) + att.file_size
            counts[pid] += 1
        off = lambda d: (d - self.env["rvt.config"].today()).days if d else None
        rows = [{
            "id": p.id, "name": p.name, "done": p.rvt_completed, "doneOn": off(p.rvt_completed_on), "onb": p.rvt_onboarded,
            "k": totals[p.id], "total": sum(totals[p.id].values()), "n": counts[p.id],
        } for p in projects if counts[p.id]]
        rows.sort(key=lambda r: (not r["done"], -r["total"]))
        return {"projects": rows, "total": sum(r["total"] for r in rows)}

    def _op_storage_files(self, a):
        """The files of one site, largest first."""
        self._storage_check()
        project = self.env["project.project"].sudo().with_context(active_test=False).browse(_num(a.get("project"))).exists()
        if not project:
            raise UserError(self.env._("Choose the project."))
        off = lambda d: (d - self.env["rvt.config"].today()).days if d else None
        conf = self.env["rvt.config"]
        files = [{
            "id": att.id, "k": kind, "what": what, "name": att.name or "", "size": att.file_size,
            "on": off(conf.to_date(att.create_date)), "mime": att.mimetype or "",
        } for att, _pid, kind, what in self._storage_rows(project)]
        files.sort(key=lambda f: (KINDS.index(f["k"]) if f["k"] in KINDS else 99, -f["size"]))
        return {"project": project.id, "done": project.rvt_completed, "files": files}

    def _op_storage_free(self, a):
        """Remove files of a completed site. The records stay: a point keeps its text, a message its words,
        a drawing its register entry; only the file is gone."""
        self._storage_check()
        project = self.env["project.project"].sudo().with_context(active_test=False).browse(_num(a.get("project"))).exists()
        if not project:
            raise UserError(self.env._("Choose the project."))
        if not project.rvt_completed:
            raise UserError(self.env._("Files can be removed only from a site marked completed."))
        wanted = {int(i) for i in (a.get("ids") or []) if str(i).isdigit()}
        rows = [r for r in self._storage_rows(project) if r[0].id in wanted]
        if not rows:
            raise UserError(self.env._("Choose the files to remove."))
        freed, count, kinds = 0, 0, {}
        for att, _pid, kind, _what in rows:
            freed += att.file_size
            count += 1
            kinds[kind] = kinds.get(kind, 0) + 1
            if att.res_field:
                record = self.env[att.res_model].sudo().browse(att.res_id).exists()
                if record:
                    # through the record, so what depends on the file follows (has a photo, is a video)
                    record.write({att.res_field: False})
                    continue
            att.unlink()
        project.message_post(body=self.env._(
            "%(who)s freed %(size)s of storage: %(n)s files removed (%(what)s).", who=self.env.user.name, size=_mb(freed),
            n=count, what=", ".join("%s %s" % (v, k) for k, v in sorted(kinds.items()))))
        return {"freed": freed, "count": count}
