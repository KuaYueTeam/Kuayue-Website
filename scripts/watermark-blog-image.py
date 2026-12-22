# /// script
# dependencies = ["Pillow"]
# ///
"""Add the KuaYue watermark to an original blog image.

Usage: uv run scripts/watermark-blog-image.py original.png watermarked.png
"""

import argparse
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageOps


LOGO_PATH = Path(__file__).with_name("kuayue-logo-2.png")
LOGO_FRACTION = 0.15
MARGIN_FRACTION = 0.02
OUTPUT_FORMATS = {".png": "PNG", ".jpg": "JPEG", ".jpeg": "JPEG", ".webp": "WEBP"}


def watermark(source: Path, destination: Path) -> None:
    output_format = OUTPUT_FORMATS.get(destination.suffix.lower())
    if output_format is None:
        raise ValueError("Output must be a PNG, JPEG, or WebP image")

    with Image.open(source) as original, Image.open(LOGO_PATH) as logo_file:
        photo = ImageOps.exif_transpose(original).convert("RGBA")
        logo = logo_file.convert("RGBA")
        logo = logo.crop(logo.getchannel("A").getbbox())

    long_edge = max(photo.size)
    width = max(1, round(long_edge * LOGO_FRACTION))
    height = max(1, round(width * logo.height / logo.width))
    margin = round(long_edge * MARGIN_FRACTION)
    if width + 2 * margin > photo.width or height + 2 * margin > photo.height:
        raise ValueError("The image is too narrow or short for the watermark")

    stamp = logo.resize((width, height), Image.Resampling.LANCZOS)
    photo.alpha_composite(stamp, (photo.width - width - margin, photo.height - height - margin))

    output = BytesIO()
    if output_format == "JPEG":
        photo.convert("RGB").save(output, format=output_format, quality=95, subsampling=0)
    else:
        photo.save(output, format=output_format, lossless=True)

    with destination.open("xb") as file:
        file.write(output.getbuffer())


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("source", type=Path, help="Original image without a watermark")
    parser.add_argument("destination", type=Path, help="New image path")
    args = parser.parse_args()
    try:
        watermark(args.source, args.destination)
    except (OSError, ValueError) as error:
        parser.exit(1, f"{parser.prog}: {error}\n")


if __name__ == "__main__":
    main()
