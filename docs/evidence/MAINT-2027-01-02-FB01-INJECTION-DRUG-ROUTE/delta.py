# ID-keyed comparison of every bank with the base commit. Run: python3 -I delta.py REPO
import json, subprocess, sys
from pathlib import Path
repo = Path(sys.argv[1]); BASE = "dec70ef94b18f5476906d748c10d38c18931ae64"
for path in sorted((repo / "banks").glob("*.json")):
    old = json.loads(subprocess.check_output(["git", "-C", str(repo), "show", f"{BASE}:banks/{path.name}"]))
    new = json.loads(path.read_text("utf-8"))
    a = {q["id"]: q for q in old["questions"]}; b = {q["id"]: q for q in new["questions"]}
    removed = [i for i in a if i not in b]; added = [i for i in b if i not in a]
    changed = [i for i in a if i in b and a[i] != b[i]]
    order = [i for i in a if i in b] == [i for i in b if i in a]
    meta = {k for k in old["meta"].keys() | new["meta"].keys() if old["meta"].get(k) != new["meta"].get(k)}
    print(f"{path.name}: {len(a)} -> {len(b)}; removed {removed}; added {added}; changed {changed}; kept order {order}; meta {sorted(meta)}")
