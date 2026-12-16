"""Export the first page of a publication figure as a self-contained SVG."""
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "vendor" / "pdf-tools"))
import pymupdf

source = Path(sys.argv[1])
with pymupdf.open(source) as document:
    # Keep vector paths intact and limit embedded photos to thumbnail resolution.
    document.rewrite_images(dpi_threshold=100, dpi_target=72, quality=88)
    svg = document[0].get_svg_image(text_as_path=True)
source.with_suffix(source.suffix + ".svg").write_text(svg, encoding="utf-8")
