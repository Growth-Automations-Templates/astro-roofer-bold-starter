#!/usr/bin/env bash
# Checks src/site.config.ts, then builds the site twice: as configured, and
# with every site-wide optional value empty (tagline, logo, phone, email,
# address, social, business type, hours, service area, services). Then checks
# that the empty build keeps every element the filled one has (check-sections.py
# rule 5). The empty build also proves an empty business-facts file builds: the
# build fails when a version 1 key is missing (src/facts/facts.ts checkFacts).
#
# The file check: the siteConfig object is a plain literal (no spreads,
# template strings, imports or `as` casts inside it), because the tagger's
# bindings and the portal's save step rewrite its values in place.
#
# Restores src/site.config.ts on exit. Run from the template root.
#
#   scripts/check-empty-config.sh
set -euo pipefail
cd "$(dirname "$0")/.."
cfg=src/site.config.ts
backup=$(mktemp)
cp "$cfg" "$backup"
trap 'cp "$backup" "$cfg"; rm -f "$backup"' EXIT

npx astro build >/dev/null
rm -rf dist-filled && mv dist dist-filled

python3 - "$cfg" <<'PY'
import re, sys
from pathlib import Path
p = Path(sys.argv[1]); s = p.read_text()

# The object literal, from `export const siteConfig` to its closing brace.
start = s.index("export const siteConfig")
body = s[s.index("{", s.index("=", start)):]
code = re.sub(r"//[^\n]*|'(?:[^'\\]|\\.)*'|\"(?:[^\"\\]|\\.)*\"", "''", body)  # strings and comments out
for bad, what in ((r"\bas\s+[A-Za-z{(\[]", "an `as` cast"), (r"\.\.\.", "a spread"), ("`", "a template string"),
                  (r"\bimport\b", "an import")):
    if re.search(bad, code):
        sys.exit(f"check-empty-config: site.config.ts: the siteConfig literal contains {what}")

def empty_list(src, key, where):
    """Replace the bracketed value of `key: [` (found by the `where` pattern) with []."""
    m = re.search(where, src)
    if not m:
        sys.exit(f"check-empty-config: no `{key}: [` in {p}")
    i, depth = m.end() - 1, 0
    for j in range(i, len(src)):
        depth += {"[": 1, "]": -1}.get(src[j], 0)
        if depth == 0:
            return src[:i] + "[]" + src[j + 1:]
    sys.exit(f"check-empty-config: unbalanced `{key}` in {p}")

# A string value in either quote style (the template writes '…', the cleanersV2
# builder "…").
STR = r"""(?:'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")"""
subs = [
    (r"(\n  tagline: )" + STR, r"\1''"),
    (r"(\n  businessType: )" + STR, r"\1''"),
    (r"(\n  logo: \{ src: )" + STR + r"(, alt: )" + STR, r"\1''\2''"),
    (r"(\n    phone: )" + STR, r"\1''"),
    (r"(\n    email: )" + STR, r"\1''"),
    (r"(\n      (?:street|city|state|zip): )" + STR, r"\1''"),
    (r"(\n  social: )\{[^}]*\}", r"\1{}"),
]
for pat, rep in subs:
    s, n = re.subn(pat, rep, s)
    if n == 0:
        sys.exit(f"check-empty-config: no match for {pat} in {p}")
for key, where in (("hours", r"\n  hours: \["), ("places", r"\bplaces: \["),
                   ("services", r"\n  services: \[")):
    s = empty_list(s, key, where)
p.write_text(s)
PY

npx astro build >/dev/null
rm -rf dist-empty && mv dist dist-empty
python3 scripts/check-sections.py dist-filled --empty-config dist-empty
