#!/usr/bin/env node
/**
 * Deterministic 1200x630 (1.91:1) OpenGraph & Twitter preview card generator.
 * Uses real JKESS product photography under public/images/ with dark industrial
 * framing, official model/spec pills, and brand mark.
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outputDir = path.join(root, 'public', 'images', 'og')
fs.mkdirSync(outputDir, { recursive: true })

const pythonCandidates = [
  '/home/ray/.local/share/agent-venvs/office/bin/python',
  'python3',
]
const pythonBin = pythonCandidates.find((candidate) => {
  if (candidate.startsWith('/')) return fs.existsSync(candidate)
  return true
})

const cards = [
  {
    filename: 'og-home.jpg',
    eyebrow: 'OFFICIAL ENERGY STORAGE BRAND OF JKBMS',
    title: 'JKESS Battery Kits,\nHV BMS & C&I ESS',
    subtitle: '51.2V 15–16kWh LiFePO4 enclosure kits, 100A/200A high-voltage BMS control hardware, and 64–261kWh commercial storage cabinets.',
    pills: ['51.2V 16S Kits', 'HV BMS 100A/200A', 'Free EU Shipping'],
    photo: 'public/images/battery-kit-hero.webp',
    accent: '#22c55e',
  },
  {
    filename: 'og-battery-kit.jpg',
    eyebrow: 'JKLR010D / JKLR015D / JKLR020D',
    title: '51.2V LiFePO4 Caster\nBattery Enclosure Kit',
    subtitle: 'Heavy-duty galvanized steel sheet enclosure for 280Ah–320Ah cells (15kWh / 16kWh assembled). Cells not included.',
    pills: ['Enclosure $300', '+LCD & BMS $400', 'CCS $599'],
    photo: 'public/images/battery-kit-hero.webp',
    accent: '#22c55e',
  },
  {
    filename: 'og-6u-battery-kit.jpg',
    eyebrow: 'JKLU010D / JKLU015D / JKLU020D',
    title: '6U 19-Inch Rack 51.2V\nLiFePO4 Battery Kit',
    subtitle: 'Modular 6U rack-mount sheet-metal kit for 16S 280Ah–320Ah cells (15kWh assembled) with optional JK-PB V19 BMS & 4.3" LCD.',
    pills: ['Enclosure $280', '+LCD & BMS $499', 'CCS $599'],
    photo: 'public/images/6u-kit/1.webp',
    accent: '#22c55e',
  },
  {
    filename: 'og-high-voltage-kit.jpg',
    eyebrow: 'HV-BC150 / HV-BC250 / HV-B6U',
    title: 'High-Voltage BMS\nControl Box Kit',
    subtitle: 'BCU-B3 master (1500V detection) & BMU-H5-16 slave (2A active balancing) for engineered 100A/200A ESS battery racks.',
    pills: ['100A $1,020', '200A $1,180', 'CAN / RS485 / isoSPI'],
    photo: 'public/images/hv-kit/1.jpg',
    accent: '#22c55e',
  },
  {
    filename: 'og-tness-ci-ess.jpg',
    eyebrow: 'COMMERCIAL & INDUSTRIAL STORAGE',
    title: 'C&I High-Voltage\nESS Cabinet Platform',
    subtitle: 'Configurable 64.3kWh to 261kWh outdoor IP55 cabinets with air or liquid cooling, 30kW–125kW PCS, and project quotation review.',
    pills: ['64.3–261kWh', 'Air / Liquid Cooled', 'Project Quotation'],
    photo: 'public/images/tness-ci-ess/main-1.webp',
    accent: '#22c55e',
  },
  {
    filename: 'og-battery-enclosures.jpg',
    eyebrow: 'MANUALS · SPECS · SELECTION',
    title: 'JKESS Battery Box\nManual & Enclosure Kits',
    subtitle: 'Official JKLR caster & JKLU 6U 51.2V LiFePO4 enclosure manuals, 280Ah–320Ah cell fitment specs, and direct-checkout kits.',
    pills: ['JKLR & JKLU Specs', '15kWh / 16kWh Kits', 'Cells Not Included'],
    photo: 'public/images/battery-kit-system.webp',
    accent: '#22c55e',
  },
  {
    filename: 'og-guides.jpg',
    eyebrow: 'JKESS TECHNICAL ENGINEERING GUIDES',
    title: 'BMS Architecture, Cells &\nInverter Compatibility',
    subtitle: 'Practical engineering references covering BCU vs BMU, CAN vs RS485 protocols, 280Ah vs 314Ah LiFePO4 cells, and ESS cooling.',
    pills: ['BCU vs BMU', 'CAN vs RS485', '280Ah vs 314Ah'],
    photo: 'public/images/hv-kit/3.jpg',
    accent: '#22c55e',
  },
]

const pyScript = `
import json, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageOps

root = sys.argv[1]
cards = json.loads(sys.argv[2])

FONT_BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
FONT_REG = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'

def load_font(path, size):
    return ImageFont.truetype(path, size)

def wrap_text(draw, text, font, max_width):
    words = text.split()
    lines, cur = [], ''
    for w in words:
        test = (cur + ' ' + w).strip()
        bbox = draw.textbbox((0, 0), test, font=font)
        if bbox[2] - bbox[0] <= max_width:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines

logo_path = os.path.join(root, 'public/images/jkess-logo-cropped.png')
logo_img = None
if os.path.exists(logo_path):
    raw_logo = Image.open(logo_path).convert('RGBA')
    # Invert dark logo to white preserving alpha
    r, g, b, a = raw_logo.split()
    white_logo = Image.merge('RGBA', (
        Image.new('L', raw_logo.size, 255),
        Image.new('L', raw_logo.size, 255),
        Image.new('L', raw_logo.size, 255),
        a
    ))
    scale = 34 / white_logo.height
    logo_img = white_logo.resize((int(white_logo.width * scale), 34), Image.Resampling.LANCZOS)

for card in cards:
    W, H = 1200, 630
    img = Image.new('RGB', (W, H), (9, 12, 16))
    draw = ImageDraw.Draw(img)

    # Subtle industrial gradient background
    for y in range(H):
        t = y / H
        r = int(8 + 6 * t)
        g = int(13 + 12 * (1 - abs(t - 0.35)))
        b = int(17 + 8 * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b))

    # Accent vertical bar & grid accents
    draw.rectangle([(0, 0), (10, H)], fill=(34, 197, 94))
    draw.line([(680, 40), (680, H - 40)], fill=(30, 41, 59), width=1)

    # Top brand header
    if logo_img is not None:
        img.paste(logo_img, (60, 44), logo_img)
    font_domain = load_font(FONT_REG, 18)
    draw.text((60, H - 52), 'www.jkesstech.com', font=font_domain, fill=(148, 163, 184))

    # Eyebrow
    font_eye = load_font(FONT_BOLD, 17)
    draw.text((60, 118), card['eyebrow'], font=font_eye, fill=(74, 222, 128))

    # Title (up to 2 lines, auto-fitted to <= 590px)
    title_size = 42
    while title_size >= 30:
        font_title = load_font(FONT_BOLD, title_size)
        max_w = max(draw.textbbox((0, 0), line, font=font_title)[2] for line in card['title'].split('\\n'))
        if max_w <= 590:
            break
        title_size -= 2
    y_cursor = 158
    for line in card['title'].split('\\n'):
        draw.text((60, y_cursor), line, font=font_title, fill=(255, 255, 255))
        y_cursor += title_size + 12

    # Subtitle
    font_sub = load_font(FONT_REG, 21)
    y_cursor += 16
    for line in wrap_text(draw, card['subtitle'], font_sub, 585)[:4]:
        draw.text((60, y_cursor), line, font=font_sub, fill=(203, 213, 225))
        y_cursor += 32

    # Spec pills
    font_pill = load_font(FONT_BOLD, 15)
    px = 60
    py = 486
    for pill in card['pills']:
        bbox = draw.textbbox((0, 0), pill, font=font_pill)
        pw = (bbox[2] - bbox[0]) + 24
        ph = 36
        if px + pw > 665:
            break
        draw.rounded_rectangle([(px, py), (px + pw, py + ph)], radius=10, fill=(20, 42, 30), outline=(34, 197, 94), width=1)
        draw.text((px + 12, py + 9), pill, font=font_pill, fill=(134, 239, 172))
        px += pw + 10

    # Right product card frame
    card_box = (712, 56, 1148, 574)
    draw.rounded_rectangle([card_box[:2], card_box[2:]], radius=24, fill=(17, 24, 32), outline=(51, 65, 85), width=2)

    photo_path = os.path.join(root, card['photo'])
    if os.path.exists(photo_path):
        photo = Image.open(photo_path).convert('RGB')
        inner_w = (card_box[2] - card_box[0]) - 28
        inner_h = (card_box[3] - card_box[1]) - 28
        photo.thumbnail((inner_w, inner_h), Image.Resampling.LANCZOS)
        # Round corners slightly or paste centered inside dark product frame
        ox = card_box[0] + (card_box[2] - card_box[0] - photo.width) // 2
        oy = card_box[1] + (card_box[3] - card_box[1] - photo.height) // 2
        img.paste(photo, (ox, oy))

    out_path = os.path.join(root, 'public/images/og', card['filename'])
    img.save(out_path, 'JPEG', quality=88, optimize=True, progressive=True)
    print(f'Generated {card["filename"]}: {img.size[0]}x{img.size[1]} ({os.path.getsize(out_path)//1024} KB)')
`

execFileSync(pythonBin, ['-c', pyScript, root, JSON.stringify(cards)], { stdio: 'inherit' })
