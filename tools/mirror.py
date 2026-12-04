#!/usr/bin/env python3
"""Mirror https://cda-social.github.io/aquarium/ into a local folder.

File list = runtime files captured by the headless crawl (union.json)
          + every file declared in kit/manifest.json (which is the
            authoritative list of all distributed assets).
Sizes from the manifest are used to verify each download.
"""
import json, os, sys, urllib.request, urllib.error, urllib.parse, concurrent.futures as cf

BASE = "https://cda-social.github.io/aquarium/"
OUT = sys.argv[1] if len(sys.argv) > 1 else "_origin"
# 需要走代理时设 MIRROR_PROXY（本机是 http://192.168.2.251:7890），默认直连
PROXY = os.environ.get("MIRROR_PROXY", "")
opener = (
    urllib.request.build_opener(urllib.request.ProxyHandler({"http": PROXY, "https": PROXY}))
    if PROXY
    else urllib.request.build_opener()
)

want = {}  # relpath -> expected size (or None)


def add(path, size=None):
    path = path.lstrip("/")
    if not path or path in want:
        return
    want[path] = size


# 1) runtime files seen in the crawl
for p in json.load(open("/tmp/union.json")):
    if p:
        add(p)

# 2) everything declared by the model-kit manifest
d = json.load(open("/tmp/kit_manifest.json"))


# kit key -> folder mapping is irrelevant: plain files live at kit/<kitKey>/<path>
for kit_key, kit in d["kits"].items():
    def walk2(o):
        if isinstance(o, dict):
            if "path" in o and "size" in o:
                yield o
            else:
                for v in o.values():
                    yield from walk2(v)
        elif isinstance(o, list):
            for v in o:
                yield from walk2(v)

    for f in walk2(kit):
        add(f.get("url") or f"kit/{kit_key}/{f['path']}", f["size"])

for name, item in d["items"].items():
    for f in item.get("files", []):
        add(f.get("url"), f["size"])

# 3) root-level extras that the crawl may not touch
for extra in ["favicon.ico", "apple-touch-icon.png", "site.webmanifest",
              "kit/manifest.json"]:
    add(extra)

print(f"{len(want)} files to fetch into {OUT}", flush=True)


def fetch(rel):
    dst = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(dst) or ".", exist_ok=True)
    exp = want[rel]
    if os.path.exists(dst):
        n = os.path.getsize(dst)
        if exp is None or n == exp:
            return rel, "cached", n
    try:
        with opener.open(BASE + urllib.parse.quote(rel), timeout=120) as r:
            data = r.read()
        ok = exp is None or len(data) == exp
        if not ok:
            return rel, f"SIZE-MISMATCH got={len(data)} want={exp}", len(data)
        with open(dst, "wb") as fh:
            fh.write(data)
        return rel, "ok", len(data)
    except urllib.error.HTTPError as e:
        return rel, f"HTTP {e.code}", 0
    except Exception as e:  # noqa: BLE001
        return rel, f"ERR {e}", 0


bad, total = [], 0
with cf.ThreadPoolExecutor(max_workers=12) as ex:
    for i, (rel, status, n) in enumerate(ex.map(fetch, list(want))):
        if status not in ("ok", "cached"):
            bad.append((rel, status))
        total += n
        if i % 100 == 0:
            print(f"  {i}/{len(want)} {total/1048576:.0f}MB", flush=True)

print(f"\ndone: {total/1048576:.1f} MB, problems={len(bad)}")
for rel, st in bad[:40]:
    print("  !", st, rel)
json.dump(bad, open(os.path.join(OUT, "_fetch-problems.json"), "w"), indent=1)
