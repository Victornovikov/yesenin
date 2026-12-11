import sys, re, collections
try:
    import yaml
except ImportError:
    print("NO_PYYAML"); sys.exit(2)
root = sys.argv[1]
p = yaml.safe_load(open(f"{root}/path.yaml", encoding="utf-8"))
meta = yaml.safe_load(open(f"{root}/poem.yaml", encoding="utf-8"))
errs = []
feat = {}
for s in p["stanzas"]:
    for f in s["features"]:
        if f["id"] in feat: errs.append(f"duplicate feature {f['id']}")
        feat[f["id"]] = f
        if f["state"] not in p["states"]: errs.append(f"bad state {f['id']}")
        if "thread" in f and f["thread"] not in {t["id"] for t in p["threads"]}:
            errs.append(f"bad thread on {f['id']}")
def refs(item, where):
    for k in ("serves", "breaks"):
        for i in item.get(k, []):
            if i not in feat: errs.append(f"{where}: unknown feature {i}")
def stanzas(path):
    t = open(path, encoding="utf-8").read().strip()
    t = re.sub(r"\n\n1923\s*$", "", t)
    return [x.strip() for x in t.split("\n\n")]
ru = stanzas(f"{root}/original.ru.txt"); en = stanzas(f"{root}/translation.en.txt")
if len(ru) != 7 or len(en) != 7: errs.append(f"stanza counts ru={len(ru)} en={len(en)}")
for s in p["stanzas"]:
    n = s["n"]
    if s["ru"].strip() != ru[n-1]: errs.append(f"stanza {n}: ru differs from original file")
    if s["final"].strip() != en[n-1]: errs.append(f"stanza {n}: final differs from translation file")
    kept = [a for a in s["attempts"] if a["verdict"] == "kept"]
    if len(kept) != 1: errs.append(f"stanza {n}: {len(kept)} kept attempts")
    elif kept[0]["text"].strip() != s["final"].strip(): errs.append(f"stanza {n}: kept attempt != final")
    if [a["n"] for a in s["attempts"]] != list(range(1, len(s["attempts"])+1)): errs.append(f"stanza {n}: attempt numbering")
    for a in s["attempts"]:
        refs(a, f"stanza {n} attempt {a['n']}")
        if a["verdict"] not in ("kept", "rejected", "superseded"): errs.append(f"stanza {n}: bad verdict")
    for c in s.get("choices", []):
        refs(c, f"stanza {n} choice {c['for']}")
        if c["picked"] not in c["options"]: errs.append(f"stanza {n}: picked not in options: {c['for']}")
def strip(t):
    t = re.sub(r"\[([^\]]*)\]\{[a-z]+\}", r"\1", t)
    return t.replace("**", "")
threads = {t["id"] for t in p["threads"]}
for marked, clean, label in ((f"{root}/original.marked.ru.md", ru, "ru"), (f"{root}/translation.marked.en.md", en, "en")):
    raw = open(marked, encoding="utf-8").read().strip()
    for tag in re.findall(r"\]\{([a-z]+)\}", raw):
        if tag not in threads: errs.append(f"{label}: unknown thread tag {tag}")
    ms = [x.strip() for x in raw.split("\n\n")]
    for i, (m, c) in enumerate(zip(ms, clean), 1):
        if strip(m) != c: errs.append(f"{label} stanza {i}: marked text differs from clean text")
        for j, line in enumerate(m.split("\n"), 1):
            b = len(re.findall(r"\*\*[^*]+\*\*", line))
            if b != 3: print(f"note: {label} {i}.{j} has {b} beats: {strip(line)}")
for k, v in meta["files"].items():
    try: open(f"{root}/{v}")
    except OSError: errs.append(f"missing file {v}")
print("states:", dict(collections.Counter(f["state"] for f in feat.values())))
print("features:", len(feat), "| attempts:", sum(len(s["attempts"]) for s in p["stanzas"]), "| choices:", sum(len(s.get("choices", [])) for s in p["stanzas"]))
print("lost:", [f["id"] for f in feat.values() if f["state"] == "lost"])
print("moved:", [f["id"] for f in feat.values() if f["state"] == "moved"])
print("ERRORS:" if errs else "OK: no errors")
for e in errs: print(" -", e)
