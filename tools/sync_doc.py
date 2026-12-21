# Copies one of Scott's Claude Docs into the repo, word for word, under a header that names the master.
# 1. Export the doc as markdown (Claude Docs read, payload {"export": {"format": "markdown"}}) to a file.
# 2. python3 tools/sync_doc.py <exported.md> <doc rev> <date> <which>
#    which: "dictionary" (VISUAL_DICTIONARY.md) or "bible" (BIBLE.md)
import sys, re
src, rev, date, which = open(sys.argv[1]).read(), sys.argv[2], sys.argv[3], sys.argv[4]
DOCS = {
  'dictionary': ('VISUAL_DICTIONARY.md', 'HOMEBOUND 3: the Visual Dictionary', 'https://claude.ai/artifact/YJDgnUZmhNi5ra6tNea7mE'),
  'bible': ('BIBLE.md', 'HOMEBOUND 3: the bible', 'https://claude.ai/artifact/GChjKZ6tKhCumBwxnqsk39'),
}
out, title, url = DOCS[which]
src = src.replace("&#32;", "")
src = re.sub(r"^(\d+)\. ## ", r"## \1. ", src, flags=re.M)        # numbered headings, as the doc shows them
lines = src.split("\n")
assert lines[0].startswith("# HOMEBOUND 3"), "not an HB3 doc export"
body = "\n".join(l.rstrip() for l in "\n".join(lines[3:]).lstrip("\n").split("\n"))   # (drops the title and byline)
header = f'''# {title}

> A copy. The master is Scott's Claude Doc "{title}"
> ({url}). Last copied: {date} (doc rev {rev}).
> Don't edit this file; edit the doc, then copy it here. Copied word for word.

'''
open(out, "w").write(header + body.rstrip() + "\n")
print("wrote", out)
