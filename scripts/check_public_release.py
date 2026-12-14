"""Basic release hygiene checks. Never print detected secret values."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
SKIP_DIRS = {".git", "node_modules", "dist", ".venv", "venv", "__pycache__", ".pytest_cache"}
BLOCKED_EXTENSIONS = {".zip", ".rar", ".7z", ".sqlite", ".sqlite3", ".db", ".pdf", ".docx", ".key", ".pem", ".pfx", ".p12", ".pyc", ".ai"}
TEXT_EXTENSIONS = {".py", ".ts", ".tsx", ".js", ".css", ".html", ".json", ".txt", ".yml", ".yaml", ".md"}
SECRET_PATTERNS = [
    re.compile(r"django-" + r"insecure-[^\s'\"\x60]+", re.I),
    re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE" + r" KEY-----"),
    re.compile(r"(?:AKIA|ASIA)[A-Z0-9]{16}"),
    re.compile(r"(?:ghp_|github_pat_)[A-Za-z0-9_]{20,}"),
]
EMAIL_PATTERN = re.compile(r"[\w.+-]+@([\w.-]+\.[A-Za-z]{2,})")
errors = []
scanned = 0

for path in ROOT.rglob("*"):
    if not path.is_file():
        continue
    relative = path.relative_to(ROOT)
    if any(part in SKIP_DIRS for part in relative.parts):
        continue
    scanned += 1
    if path.suffix.lower() in BLOCKED_EXTENSIONS or (
        path.name.startswith(".env") and path.name != ".env.example"
    ):
        errors.append(f"{relative}: prohibited release file")
        continue
    if path.suffix not in TEXT_EXTENSIONS:
        continue
    # npm's generated dependency metadata contains public registry data.
    if path.name == "package-lock.json":
        continue
    content = path.read_text(encoding="utf-8")
    if any(pattern.search(content) for pattern in SECRET_PATTERNS):
        errors.append(f"{relative}: possible credential pattern found")
    if relative.parts[:2] == ("FrontEnd", "src"):
        for match in EMAIL_PATTERN.finditer(content):
            if match.group(1).lower() not in {"example.com", "example.org", "example.net"}:
                errors.append(f"{relative}: non-example email address")
                break

if errors:
    print("\n".join(errors), file=sys.stderr)
    sys.exit(1)

print(f"Basic public-release scan passed ({scanned} files).")
