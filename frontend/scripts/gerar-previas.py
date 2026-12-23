"""Gera as imagens de prévia de link (1200x630) em public/assets/og.

Lê slug, alvo e foto direto do catálogo de nichos. Requer Pillow e a fonte Segoe UI.
Uso, dentro de frontend/: python scripts/gerar-previas.py
"""
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

RAIZ = Path(__file__).resolve().parent.parent
CATALOGO = RAIZ / "src/app/features/public/portfolio/nichos/nichos.catalog.ts"
SAIDA = RAIZ / "public/assets/og"
TAMANHO = (1200, 630)
MARGEM = 72


def fonte(arquivo, tamanho):
    return ImageFont.truetype(f"C:/Windows/Fonts/{arquivo}", tamanho)


def quebrar(desenho, texto, fonte_, largura):
    linhas = [""]
    for palavra in texto.split():
        teste = f"{linhas[-1]} {palavra}".strip()
        if linhas[-1] and desenho.textlength(teste, font=fonte_) > largura:
            linhas.append(palavra)
        else:
            linhas[-1] = teste
    return linhas


def gerar(nome, titulo, apoio, foto=None):
    if foto:
        base = ImageOps.fit(Image.open(foto).convert("RGB"), TAMANHO, Image.LANCZOS)
    else:
        base = Image.linear_gradient("L").rotate(90).resize(TAMANHO)
        base = ImageOps.colorize(base, "#1a1a2e", "#4338ca")
    # Escurece a esquerda, onde fica o texto.
    mascara = Image.linear_gradient("L").rotate(90, expand=True).resize(TAMANHO)
    mascara = mascara.point(lambda v: min(235, int(255 - v * 0.75)) if foto else 0)
    base.paste(Image.new("RGB", TAMANHO, "#0f172a"), (0, 0), mascara)

    d = ImageDraw.Draw(base)
    marca = fonte("segoeuib.ttf", 40)
    d.text((MARGEM, 60), "Esteban", font=marca, fill="white")
    d.text((MARGEM + d.textlength("Esteban", font=marca), 60), "Hub", font=marca, fill="#a5b4fc")

    grande = fonte("segoeuib.ttf", 76)
    linhas = quebrar(d, titulo, grande, 860)
    y = 330 - len(linhas) * 46
    for linha in linhas:
        d.text((MARGEM, y), linha, font=grande, fill="white")
        y += 92
    d.text((MARGEM, y + 18), apoio, font=fonte("segoeui.ttf", 34), fill="#e2e8f0")
    d.text((MARGEM, 535), "estebanhub.com", font=fonte("seguisb.ttf", 30), fill="#c7d2fe")
    base.save(SAIDA / f"{nome}.jpg", quality=82, optimize=True, progressive=True)


SAIDA.mkdir(parents=True, exist_ok=True)
gerar("estebanhub", "Sites que trazem clientes", "Sites institucionais, lojas virtuais e landing pages")
nichos = re.findall(
    r"slug: '([^']+)'.*?alvo: '([^']+)'.*?imagem: '([^']+)'", CATALOGO.read_text("utf-8"), re.S
)
for slug, alvo, imagem in nichos:
    gerar(slug, f"Site para {alvo}", "Veja o modelo e navegue ao vivo", RAIZ / "public" / imagem)
print(len(nichos) + 1, "imagens geradas")
