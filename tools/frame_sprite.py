"""Re-frame the product sprite so every tile is filled edge to edge.

Source: tools/products-sprite-source.webp (4 x 5 grid of 600px tiles, photos
letterboxed on cream). Output: assets/images/products-sprite.webp.

Near-square photos are cropped to fill the tile. Wide or tall photos are kept
whole and centred over a soft, blurred copy of themselves, so nothing important
is cut off. Run:  python tools/frame_sprite.py
"""
from pathlib import Path
from PIL import Image, ImageFilter, ImageChops, ImageStat

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'tools' / 'products-sprite-source.webp'
OUT = ROOT / 'assets' / 'images' / 'products-sprite.webp'
COLS, ROWS, TILE = 4, 5, 600
SQUARE_ENOUGH = (0.74, 1.35)   # aspect range that is safe to crop to fill


def content_box(tile):
    """Bounding box of the photo inside a tile, ignoring the flat cream margin."""
    bg = Image.new('RGB', tile.size, tile.getpixel((2, 2)))
    diff = ImageChops.difference(tile, bg).convert('L').point(lambda v: 255 if v > 18 else 0)
    box = diff.getbbox()
    return box or (0, 0, *tile.size)


def is_blank(tile):
    return max(ImageStat.Stat(tile).stddev) < 4


def cover(img, size):
    w, h = img.size
    scale = max(size / w, size / h)
    img = img.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
    left, top = (img.width - size) // 2, (img.height - size) // 2
    return img.crop((left, top, left + size, top + size))


def contain_on_blur(img, size, inset=0.92):
    backdrop = cover(img, size).filter(ImageFilter.GaussianBlur(28))
    backdrop = Image.blend(backdrop, Image.new('RGB', backdrop.size, (247, 243, 237)), 0.35)
    w, h = img.size
    scale = min(size * inset / w, size * inset / h)
    photo = img.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
    shadow = Image.new('RGBA', (photo.width + 40, photo.height + 40), (0, 0, 0, 0))
    shadow.paste((40, 30, 20, 70), (20, 26, 20 + photo.width, 26 + photo.height))
    shadow = shadow.filter(ImageFilter.GaussianBlur(14))
    x, y = (size - photo.width) // 2, (size - photo.height) // 2
    backdrop.paste(shadow, (x - 20, y - 20), shadow)
    backdrop.paste(photo, (x, y))
    return backdrop


def main():
    sheet = Image.open(SRC).convert('RGB')
    out = Image.new('RGB', sheet.size, (247, 243, 237))
    for row in range(ROWS):
        for col in range(COLS):
            x, y = col * TILE, row * TILE
            tile = sheet.crop((x, y, x + TILE, y + TILE))
            if is_blank(tile):
                continue
            photo = tile.crop(content_box(tile))
            ratio = photo.width / photo.height
            framed = cover(photo, TILE) if SQUARE_ENOUGH[0] <= ratio <= SQUARE_ENOUGH[1] else contain_on_blur(photo, TILE)
            out.paste(framed, (x, y))
            print(f'tile r{row} c{col}: {photo.size} ratio {ratio:.2f} ->', 'crop' if SQUARE_ENOUGH[0] <= ratio <= SQUARE_ENOUGH[1] else 'blur frame')
    out.save(OUT, 'WEBP', quality=84, method=6)
    print('saved', OUT, OUT.stat().st_size // 1024, 'KB')


if __name__ == '__main__':
    main()
