"""
갤러리 사진 웹용 변환
사용법: 프로젝트 루트에서  python scripts/make-gallery.py

images/gallery/ 의 원본(1.jpg, 2.JPG ...)을 읽어서
  images/gallery/thumb/N.jpg  - 폴라로이드 판에 쓰는 썸네일 (긴 변 600px)
  images/gallery/large/N.jpg  - 사진 팝업에 쓰는 큰 사진 (긴 변 1600px)
을 만든다. 원본은 건드리지 않는다.
휴대폰 사진의 회전 정보(EXIF)를 반영해서 눕지 않게 저장한다.
"""

from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "images" / "gallery"
OUTPUTS = {"thumb": (600, 80), "large": (1600, 85)}  # 폴더: (긴 변 px, JPEG 품질)

sources = sorted(
    (p for p in SRC.iterdir() if p.is_file() and p.suffix.lower() in (".jpg", ".jpeg", ".png")),
    key=lambda p: (len(p.stem), p.stem),
)

for name in OUTPUTS:
    (SRC / name).mkdir(exist_ok=True)

for src in sources:
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        for name, (max_side, quality) in OUTPUTS.items():
            out = im.copy()
            out.thumbnail((max_side, max_side), Image.LANCZOS)
            dest = SRC / name / f"{src.stem.lower()}.jpg"
            out.save(dest, "JPEG", quality=quality, optimize=True, progressive=True)
            print(f"[OK] {src.name} -> {name}/{dest.name}  {out.size[0]}x{out.size[1]}  {dest.stat().st_size // 1024} KB")

print(f"\n완료: {len(sources)}장")
