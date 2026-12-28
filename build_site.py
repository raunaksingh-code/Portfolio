"""Stage only public web assets for GitHub Pages and local previews."""

from pathlib import Path
from shutil import copyfile

root = Path(__file__).resolve().parent
output = root / "_site"
patterns = (
    "index.html",
    "case-studies/*.html",
    "assets/css/*.css",
    "assets/js/*.js",
    "assets/vendor/*.js",
    "assets/img/**/*.jpg",
    "assets/img/**/*.png",
    "assets/img/**/*.svg",
)
files = {path.relative_to(root) for pattern in patterns for path in root.glob(pattern)}

# Refuse to publish unexpected files left by a previous build.
for path in output.rglob("*"):
    if path.is_symlink() or (path.is_file() and path.relative_to(output) not in files):
        raise SystemExit(f"Unexpected file in build directory: {path}")

for relative in files:
    source = root / relative
    if source.resolve() != source:
        raise SystemExit(f"Unexpected link: {source}")
    target = output / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    copyfile(source, target)
