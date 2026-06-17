from PIL import Image
from collections import Counter
import sys

try:
    img = Image.open('src/assets/WorldTekLogo.jpeg')
    img = img.convert('RGB')
    
    # Resize to speed up processing
    img.thumbnail((100, 100))
    pixels = list(img.getdata())
    
    # Simple color quantization to find dominant colors
    quantized_pixels = [(r//16 * 16, g//16 * 16, b//16 * 16) for r, g, b in pixels]
    counts = Counter(quantized_pixels)
    
    print("Dominant colors (RGB):")
    for color, count in counts.most_common(10):
        # Ignore near pure white or black backgrounds if possible, but list them
        print(f"RGB{color} - count: {count} - Hex: #{color[0]:02x}{color[1]:02x}{color[2]:02x}")
except Exception as e:
    print(f"Error: {e}")
