#!/usr/bin/env python3
"""把 https://cda-social.github.io/aquarium/ 的全部素材镜像到本地目录。

素材清单来自两处，合起来就是"全站素材"：
  1. docs/union.json —— 无头浏览器爬全站时记录下来的运行时文件（页面、JS chunk、贴图…）
  2. 站点自己的 kit/manifest.json —— 官方模型分发清单，声明了每个文件的路径和字节数

第 2 份是权威清单，每个文件下回来都会按它声明的大小校验，所以镜像是否完整一眼能看出来。

用法：
    python3 tools/mirror.py [输出目录]            # 默认 _origin
    MIRROR_PROXY=http://192.168.2.251:7890 ...   # 需要走代理时
"""
import concurrent.futures as cf
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

BASE = os.environ.get("MIRROR_BASE", "https://cda-social.github.io/aquarium/")
OUT = sys.argv[1] if len(sys.argv) > 1 else "_origin"
UNION = os.environ.get("MIRROR_UNION", "docs/union.json")

PROXY = os.environ.get("MIRROR_PROXY", "")
opener = (
    urllib.request.build_opener(urllib.request.ProxyHandler({"http": PROXY, "https": PROXY}))
    if PROXY
    else urllib.request.build_opener()
)

want = {}  # 相对路径 -> 期望字节数（None 表示不校验）


def add(path, size=None):
    if not path:
        return
    path = path.lstrip("/")
    if path and path not in want:
        want[path] = size


def open_url(rel, timeout=120):
    return opener.open(BASE + urllib.parse.quote(rel), timeout=timeout)


# 1) 爬虫记录下来的运行时文件
if os.path.exists(UNION):
    with open(UNION, encoding="utf-8") as fh:
        for path in json.load(fh):
            add(path)
    print(f"运行时文件清单：{UNION}")
else:
    print(f"! 没找到 {UNION}，只按模型清单镜像（页面/JS 会缺）")

# 2) 官方模型清单（直接问站点要，避免本地副本过期）
with open_url("kit/manifest.json") as r:
    manifest = json.loads(r.read().decode("utf-8"))


def walk_files(node):
    """递归找出清单里所有 {path, size} 的文件条目"""
    if isinstance(node, dict):
        if "path" in node and "size" in node:
            yield node
        else:
            for value in node.values():
                yield from walk_files(value)
    elif isinstance(node, list):
        for value in node:
            yield from walk_files(value)


# kit 自带的文件（README、示例、制作脚本）放在 kit/<kitKey>/<path> 下
for kit_key, kit in manifest["kits"].items():
    for f in walk_files(kit):
        add(f.get("url") or f"kit/{kit_key}/{f['path']}", f["size"])

# 每个模型自带的文件（glb / 贴图）已经有 url，直接用
for item in manifest["items"].values():
    for f in item.get("files", []):
        add(f.get("url"), f["size"])

# 3) 爬虫不一定碰到的根文件
for extra in ("index.html", "favicon.ico", "apple-touch-icon.png", "site.webmanifest",
              "kit/manifest.json"):
    add(extra)

print(f"共 {len(want)} 个文件 → {OUT}", flush=True)


def fetch(rel):
    dst = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(dst) or ".", exist_ok=True)
    expected = want[rel]

    # 已经有了就跳过（大小对得上时）
    if os.path.exists(dst):
        size = os.path.getsize(dst)
        if expected is None or size == expected:
            return rel, "cached", size

    try:
        with open_url(rel) as r:
            data = r.read()
    except urllib.error.HTTPError as e:
        return rel, f"HTTP {e.code}", 0
    except Exception as e:  # noqa: BLE001
        return rel, f"ERR {e}", 0

    if expected is not None and len(data) != expected:
        return rel, f"SIZE-MISMATCH got={len(data)} want={expected}", len(data)

    with open(dst, "wb") as fh:
        fh.write(data)
    return rel, "ok", len(data)


problems, total = [], 0
with cf.ThreadPoolExecutor(max_workers=12) as pool:
    for i, (rel, status, size) in enumerate(pool.map(fetch, list(want))):
        if status not in ("ok", "cached"):
            problems.append((rel, status))
        total += size
        if i % 100 == 0:
            print(f"  {i}/{len(want)} {total / 1048576:.0f} MB", flush=True)

print(f"\n完成：{total / 1048576:.1f} MB，问题 {len(problems)} 个")
for rel, status in problems[:40]:
    print("  !", status, rel)

with open(os.path.join(OUT, "_fetch-problems.json"), "w", encoding="utf-8") as fh:
    json.dump(problems, fh, ensure_ascii=False, indent=1)

# 校验没过的文件当作失败，CI 里能直接看出来
sys.exit(1 if problems else 0)
