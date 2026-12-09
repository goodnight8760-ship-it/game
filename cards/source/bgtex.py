# 절차적 배경 텍스처: 나무판(wood), 흙바닥(ground)
import numpy as np, pathlib
from PIL import Image, ImageDraw, ImageFilter
out = pathlib.Path(__file__).parent / 'bg'; out.mkdir(exist_ok=True)
rng = np.random.default_rng(7)

def pnoise(h, w, scale, aniso=(1, 1)):
    """주기적(타일링) 노이즈: FFT 필터링한 백색 잡음"""
    f = np.fft.fft2(rng.standard_normal((h, w)))
    ky = np.fft.fftfreq(h)[:, None] * aniso[0]; kx = np.fft.fftfreq(w)[None, :] * aniso[1]
    k = np.sqrt(kx**2 + ky**2) * scale
    f *= np.exp(-k**2 * 4) * (k > 0)
    n = np.real(np.fft.ifft2(f)); return (n - n.mean()) / (n.std() + 1e-9)

def fbm(h, w, scales, aniso=(1, 1)):
    t = 0; a = 1; s = 0
    for sc in scales: t = t + a * pnoise(h, w, sc, aniso); s += a; a *= .55
    return t / s

def cmap(v, stops):
    v = np.clip(v, 0, 1); xs = [s[0] for s in stops]; out = np.zeros(v.shape + (3,))
    for c in range(3): out[..., c] = np.interp(v, xs, [s[1][c] for s in stops])
    return out

# ---------- 나무판 ----------
W, H = 1024, 640; PH = 80
grain = fbm(H, W, [40, 90, 200], aniso=(1, 14))      # 가로로 길게 늘어진 결
fine = fbm(H, W, [300, 600], aniso=(1, 22))
img = np.zeros((H, W, 3))
for i in range(H // PH):
    y0 = i * PH; sl = slice(y0, y0 + PH)
    tone = rng.uniform(-.12, .12)
    rings = np.sin((np.arange(PH)[:, None] * .22 + grain[sl] * 3.2 + rng.uniform(0, 6)) * 1.0)
    v = .52 + tone + rings * .07 + grain[sl] * .1 + fine[sl] * .06
    img[sl] = cmap(v, [(0, (40, 22, 10)), (.35, (92, 56, 28)), (.55, (128, 82, 42)), (.75, (160, 110, 60)), (1, (190, 140, 82))])
    # 판자 이음매(세로) 하나
    x = int(rng.uniform(100, W - 100))
    img[sl, x - 2:x + 2] *= .35
    img[sl, x + 2:x + 4] *= 1.15
# 판자 사이 홈 + 하이라이트
for i in range(H // PH):
    y = i * PH
    img[y:y + 3] *= .25; img[(y + 3) % H:(y + 5) % H or H] *= 1.18; img[(y - 3) % H:y or H] *= .7
# 은은한 얼룩
img *= (1 + fbm(H, W, [8, 16]) [..., None] * .08)
im = Image.fromarray(np.clip(img, 0, 255).astype('uint8'))
d = ImageDraw.Draw(im)
for i in range(H // PH):   # 못
    for x in (30,):
        for yy in (i * PH + 18, i * PH + PH - 18):
            d.ellipse((x - 5, yy - 5, x + 5, yy + 5), fill=(30, 22, 16)); d.ellipse((x - 3, yy - 4, x + 2, yy + 1), fill=(120, 110, 96))
im.filter(ImageFilter.UnsharpMask(1.5, 40, 2)).save(out / 'wood.jpg', quality=82)

# ---------- 흙바닥 ----------
S = 768
base = fbm(S, S, [6, 14, 34, 90, 200])
det = fbm(S, S, [180, 400])
v = .5 + base * .16 + det * .07
img = cmap(v, [(0, (58, 40, 24)), (.4, (108, 80, 50)), (.55, (140, 108, 70)), (.7, (166, 134, 92)), (1, (196, 170, 126))])
# 이끼 얼룩
moss = np.clip(fbm(S, S, [5, 12]) - .6, 0, 1)[..., None]
img = img * (1 - moss * .5) + np.array([84, 96, 44]) * moss * .5
im = Image.fromarray(np.clip(img, 0, 255).astype('uint8')).convert('RGBA')
lay = Image.new('RGBA', (S, S)); d = ImageDraw.Draw(lay)
def wrap(fn, x, y, r):
    for dx in (-S, 0, S):
        for dy in (-S, 0, S):
            if -r < x + dx < S + r and -r < y + dy < S + r: fn(x + dx, y + dy)
# 갈라진 틈
for _ in range(8):
    x, y = rng.uniform(0, S, 2); a = rng.uniform(0, 6.28)
    for _ in range(int(rng.uniform(8, 22))):
        a += rng.uniform(-.7, .7); nx, ny = x + np.cos(a) * 9, y + np.sin(a) * 9
        wrap(lambda X, Y, nx=nx - x, ny=ny - y: d.line((X, Y, X + nx, Y + ny), fill=(40, 24, 10, 90), width=2), x, y, 20)
        x, y = nx % S, ny % S
# 자갈
for _ in range(110):
    x, y = rng.uniform(0, S, 2); r = rng.uniform(2, 6) if rng.random() < .85 else rng.uniform(7, 12)
    g = int(rng.uniform(90, 170)); col = (g, int(g * .9), int(g * .78))
    def peb(X, Y, r=r, col=col):
        d.ellipse((X - r + 2, Y - r * .7 + 3, X + r + 2, Y + r * .7 + 3), fill=(25, 15, 6, 120))
        d.ellipse((X - r, Y - r * .7, X + r, Y + r * .7), fill=col + (255,))
        d.ellipse((X - r * .6, Y - r * .6, X + r * .2, Y - r * .05), fill=tuple(min(255, c + 45) for c in col) + (200,))
    wrap(peb, x, y, 20)
# 풀 포기
for _ in range(70):
    x, y = rng.uniform(0, S, 2)
    def tuft(X, Y):
        for _ in range(7):
            a = rng.uniform(-1, 1); l = rng.uniform(6, 14)
            d.line((X, Y, X + a * 6, Y - l), fill=(int(rng.uniform(70, 110)), int(rng.uniform(96, 130)), 40, 230), width=2)
    wrap(tuft, x, y, 20)
im = Image.alpha_composite(im, lay.filter(ImageFilter.GaussianBlur(.6))).convert('RGB')
im.filter(ImageFilter.UnsharpMask(1.2, 50, 2)).save(out / 'ground.jpg', quality=80)
print('ok')
