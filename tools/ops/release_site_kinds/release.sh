#!/usr/bin/env bash
# Release "types of site" (18 Dec 2026) to production: erp.revert.co.in on the shared Odoo 20 server.
#
# Run as root on the server, from the folder holding this script and its bundle:
#   bash release.sh            check, back up, swap the four modules, upgrade, restart, verify
#   bash release.sh --back     put the earlier four modules back and restart (the way back)
#
# The bundle (site_kinds_<commit>.tar.gz) is `git archive` of rvt_base rvt_project rvt_desk rvt_api at the merge commit
# on branch 20.0. Rehearsed on a restore of the 17 Dec backup: the upgrade takes ~10 s and every project keeps its type.
# The restart drops both sites on erp-odoo20 for a few seconds: announce it to Albatross first.
set -euo pipefail

DB=erp.revert.co.in
ADDONS=/opt/erp/addons/revert
MODULES=(rvt_base rvt_project rvt_desk rvt_api)
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
KEEP=/opt/erp/releases/revert/site_kinds_20261218
MAINLOG=/var/log/erp/odoo20.log
sql() { sudo -u erp psql -d "$DB" -XAtc "$1"; }
# upgrade_log PID OFFSET: the main log's lines written since OFFSET by process PID, with the continuation lines of a
# traceback under them. A log rotated during the run (smaller than OFFSET) is read from its start.
upgrade_log() {
    local from=$(( $2 + 1 ))
    [ "$(stat -c %s "$MAINLOG")" -lt "$2" ] && from=1
    tail -c +"$from" "$MAINLOG" | awk -v p="$1" '/^[0-9]{4}-[0-9]{2}-[0-9]{2} / {mine = ($3 == p)} mine'
}
say() { printf '\n== %s\n' "$*"; }

if [ "${1:-}" = "--back" ]; then
    [ -d "$KEEP/before" ] || { echo "No earlier modules kept in $KEEP/before." >&2; exit 1; }
    say "Putting the earlier modules back"
    for m in "${MODULES[@]}"; do rm -rf "${ADDONS:?}/$m"; cp -a "$KEEP/before/$m" "$ADDONS/$m"; done
    cp -a "$KEEP/before/REVISION" "$ADDONS/REVISION"
    systemctl restart erp-odoo20
    echo "Done. The database keeps the new table rvt_site_kind (unused by the earlier code); project types never changed."
    exit 0
fi

[ "$(id -u)" = 0 ] || { echo "Run as root." >&2; exit 1; }
BUNDLE="$(ls "$HERE"/site_kinds_*.tar.gz | head -1)"
(cd "$HERE" && sha256sum -c SHA256SUMS)

say "1. What production runs now"
cat "$ADDONS/REVISION"
sql "select name||' '||latest_version from ir_module_module where name in ('rvt_base','rvt_project','rvt_desk','rvt_api') order by 1"
expected=$'rvt_api 20.0.1.7.4\nrvt_base 20.0.1.6.1\nrvt_desk 20.0.1.9.2\nrvt_project 20.0.1.3.1'
[ "$(sql "select name||' '||latest_version from ir_module_module where name in ('rvt_base','rvt_project','rvt_desk','rvt_api') order by 1")" = "$expected" ] \
    || { echo "Production is not on the versions this release was rehearsed from. Stop." >&2; exit 1; }

say "2. Backup first (the way back for the data)"
systemctl start erp-backup.service
stamp="$(ls -d /opt/erp/backups/$DB/*/ | sort | tail -1)"
(cd "$stamp" && sha256sum -c SHA256SUMS)
echo "Backup: $stamp"

say "3. Projects' types before"
mkdir -p "$KEEP"
sql "select id||':'||coalesce(rvt_site_kind,'-') from project_project order by id" > "$KEEP/kinds_before.txt"
wc -l < "$KEEP/kinds_before.txt"

say "4. Code: keep the earlier modules, put the new ones in"
rm -rf "$KEEP/before" "$KEEP/new"; mkdir -p "$KEEP/before" "$KEEP/new"
for m in "${MODULES[@]}"; do cp -a "$ADDONS/$m" "$KEEP/before/$m"; done
cp -a "$ADDONS/REVISION" "$KEEP/before/REVISION"
tar -xzf "$BUNDLE" -C "$KEEP/new"
for m in "${MODULES[@]}"; do rm -rf "${ADDONS:?}/$m"; cp -a "$KEEP/new/$m" "$ADDONS/$m"; done
cp "$HERE/REVISION" "$ADDONS/REVISION"
chown -R erp:erp "$ADDONS"

say "5. Upgrade the four modules"
# odoo20.conf sets logfile=, so odoo-bin writes to the service's main log, not to the terminal. The running service
# writes there too: keep only the lines of this run's process (and the traceback lines under them).
before=$(stat -c %s "$MAINLOG")
status=0
sudo -u erp bash -c 'echo "PID $$"; exec "$@"' _ /opt/erp/venv/bin/python /opt/erp/odoo20/odoo/odoo-bin \
    -c /etc/erp/odoo20.conf -d "$DB" -u rvt_base,rvt_project,rvt_desk,rvt_api --stop-after-init --no-http \
    > "$KEEP/upgrade.out" 2>&1 || status=$?
pid=$(sed -n 's/^PID //p' "$KEEP/upgrade.out" | head -1)
upgrade_log "$pid" "$before" > "$KEEP/upgrade.log"
grep -E " (ERROR|CRITICAL) |Modules loaded|Registry loaded" "$KEEP/upgrade.log" | cut -c1-200 || true
if [ "$status" != 0 ] || grep -qE " (ERROR|CRITICAL) " "$KEEP/upgrade.log" || ! grep -q "Modules loaded" "$KEEP/upgrade.log"; then
    echo "The upgrade failed or logged errors (exit $status; see $KEEP/upgrade.log and upgrade.out). Nothing restarted." >&2
    echo "Run: bash release.sh --back" >&2
    exit 1
fi

say "6. One restart (announced)"
systemctl restart erp-odoo20
sleep 5
systemctl is-active erp-odoo20

say "7. Check"
sql "select name||' '||latest_version from ir_module_module where name in ('rvt_base','rvt_project','rvt_desk','rvt_api') order by 1"
sql "select code||' · '||(name->>'en_US') from rvt_site_kind order by sequence"
sql "select id||':'||coalesce(rvt_site_kind,'-') from project_project order by id" > "$KEEP/kinds_after.txt"
if diff -q "$KEEP/kinds_before.txt" "$KEEP/kinds_after.txt" >/dev/null; then
    echo "Every project kept its type."
else
    echo "PROJECT TYPES CHANGED: diff $KEEP/kinds_before.txt $KEEP/kinds_after.txt" >&2; exit 1
fi
echo
echo "Released. Open https://$DB/rvt/desk › Setup › Site types, and New project › Add next to Type of site."
