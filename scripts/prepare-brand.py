"""Prepare web assets from the supplied Madhav Labs logo without changing it."""
from pathlib import Path
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / 'assets' / 'brand'
OUTPUT.mkdir(parents=True, exist_ok=True)
source = Image.open(ROOT / 'Madhav Labs Circuit Logo.png').convert('RGB')
channels = [channel.point(lambda value: 255 if value < 180 else 0) for channel in source.split()]
mask = ImageChops.lighter(ImageChops.lighter(channels[0], channels[1]), channels[2])
bounds = mask.getbbox()
if not bounds:
    raise ValueError('The supplied logo has no visible artwork.')

artwork = Image.new('RGBA', source.size)
pixels = []
for red, green, blue in source.get_flattened_data():
    minimum = min(red, green, blue)
    alpha = 255 if minimum <= 180 else round(max(0, 228 - minimum) / 48 * 255)
    if 0 < alpha < 255:
        fraction = alpha / 255
        red, green, blue = [round(max(0, min(255, (value - 255 * (1 - fraction)) / fraction))) for value in (red, green, blue)]
    pixels.append((red, green, blue, alpha))
artwork.putdata(pixels)
left, top, right, bottom = bounds
padding = 5
logo = artwork.crop((max(0, left - padding), max(0, top - padding), min(source.width, right + padding), min(source.height, bottom + padding)))
logo = logo.resize((960, round(960 * logo.height / logo.width)), Image.Resampling.LANCZOS)
logo.save(OUTPUT / 'madhav-labs-logo.webp', quality=95, method=6)
logo.save(OUTPUT / 'madhav-labs-logo.png', optimize=True)

def on_dark(image):
    result = image.copy()
    result.putdata([(255, 255, 255, alpha) if blue > red + 15 and green < 140 and blue < 165 and red < 110 else (red, green, blue, alpha) for red, green, blue, alpha in image.get_flattened_data()])
    return result

on_dark(logo).save(OUTPUT / 'madhav-labs-logo-dark.webp', quality=95, method=6)

# Separate the circuit monogram from the wordmark; preserve both circuit nodes.
mark = artwork.crop((left - padding, top - padding, 742, bottom + padding))
mark_pixels = mark.load()
for y in range(mark.height):
    for x in range(mark.width):
        if x + left - padding >= 620 and y + top - padding < 475:
            mark_pixels[x, y] = (0, 0, 0, 0)
mark = mark.crop(mark.getbbox())
mark.thumbnail((448, 448), Image.Resampling.LANCZOS)
square = Image.new('RGBA', (512, 512))
square.alpha_composite(mark, ((512 - mark.width) // 2, (512 - mark.height) // 2))
square.save(OUTPUT / 'madhav-labs-mark.png', optimize=True)
on_dark(square).save(OUTPUT / 'madhav-labs-mark-dark.png', optimize=True)
touch = Image.new('RGBA', (512, 512), '#ffffff')
touch.alpha_composite(square)
touch.convert('RGB').resize((180, 180), Image.Resampling.LANCZOS).save(OUTPUT / 'apple-touch-icon.png', optimize=True)
square.save(ROOT / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
print(f'Prepared Madhav Labs wordmark ({logo.width} × {logo.height}), circuit mark, dark variants, and browser icons.')
