"""Publish vault doc notes to Google Drive as .docx without overwriting the team's edits.

Usage:
  python -I docsync.py check
      Report every tracked Drive file that changed since our last publish.
  python -I docsync.py diff <drive.docx> <note.md>
      Paragraph diff: Drive copy vs. what the vault note would produce now.
  python -I docsync.py publish <note.md> <drive.docx> [--force]
      Build the .docx from the note (everything above "## Internal") and copy it
      to Drive. Refuses if the Drive file changed since our last publish, unless
      --force (use only after the Drive edits are folded into the note).

State (hash of each file as we last wrote it) lives in state.json beside this script.
"""
import difflib, hashlib, html, json, os, re, shutil, subprocess, sys, tempfile, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
STATE = os.path.join(HERE, "state.json")


def load():
    try:
        return json.load(open(STATE, encoding="utf-8"))
    except FileNotFoundError:
        return {}


def save(st):
    json.dump(st, open(STATE, "w", encoding="utf-8"), indent=2)


def sha(p):
    return hashlib.sha256(open(p, "rb").read()).hexdigest()


def paras(p):
    x = zipfile.ZipFile(p).read("word/document.xml").decode("utf-8")
    out = []
    for blk in re.findall(r"<w:p[ >].*?</w:p>", x, re.S):
        t = html.unescape("".join(re.findall(r"<w:t[^>]*>([^<]*)", blk))).strip()
        if t:
            out.append(t)
    return out


def build(md):
    fd, tmp = tempfile.mkstemp(suffix=".docx"); os.close(fd)
    subprocess.run(["node", os.path.join(HERE, "md2docx.js"), md, tmp], check=True, capture_output=True)
    clean = tmp + ".clean"
    with zipfile.ZipFile(tmp) as a, zipfile.ZipFile(clean, "w", zipfile.ZIP_DEFLATED) as b:
        for i in a.infolist():
            if not i.filename.endswith("/"):
                b.writestr(i, a.read(i.filename))
    os.remove(tmp)
    return clean


def show_diff(drive, md):
    new = build(md)
    a, b = paras(drive), paras(new)
    os.remove(new)
    lines = [l for l in difflib.unified_diff(a, b, "drive", "vault", lineterm="", n=0) if not l.startswith("@@")]
    sys.stdout.buffer.write(("\n".join(lines) or "(no text differences)").encode("utf-8") + b"\n")


def key(p):
    return os.path.normcase(os.path.abspath(p))


def main():
    st = load()
    cmd = sys.argv[1] if len(sys.argv) > 1 else "check"
    if cmd == "check":
        for k, v in st.items():
            if not os.path.exists(k):
                print("MISSING ", k)
            elif sha(k) != v:
                print("CHANGED ", k)
            else:
                print("ok      ", k)
    elif cmd == "diff":
        show_diff(sys.argv[2], sys.argv[3])
    elif cmd == "publish":
        md, drive = sys.argv[2], sys.argv[3]
        force = "--force" in sys.argv
        if os.path.exists(drive) and not force and st.get(key(drive)) != sha(drive):
            print("REFUSED: Drive copy changed since our last publish (or was never published by us).")
            print("Fold these edits into the note first, then publish with --force:")
            show_diff(drive, md)
            sys.exit(2)
        new = build(md)
        shutil.copyfile(new, drive)
        os.remove(new)
        st[key(drive)] = sha(drive)
        save(st)
        print("published", drive)
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
