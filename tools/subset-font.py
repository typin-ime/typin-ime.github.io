"""Cut Noto Sans TC down to the characters the site uses.

    node build.mjs --charset
    python tools/subset-font.py <NotoSansTC variable font>

Needs fontTools. WOFF2 needs Brotli: the brotli module when it is installed,
otherwise the one built into Node.
"""
import subprocess
import sys
import types
from pathlib import Path

FONTS = Path(__file__).resolve().parent.parent / "public" / "fonts"

try:
    import brotli  # noqa: F401
except ImportError:
    JS = (
        "const z=require('zlib'),b=[];process.stdin.on('data',d=>b.push(d)).on('end',()=>{"
        "const i=Buffer.concat(b),c=z.constants;process.stdout.write(z.brotliCompressSync(i,{params:{"
        "[c.BROTLI_PARAM_QUALITY]:11,[c.BROTLI_PARAM_MODE]:c.BROTLI_MODE_FONT,"
        "[c.BROTLI_PARAM_SIZE_HINT]:i.length}}))})"
    )
    shim = types.ModuleType("brotli")
    shim.MODE_FONT = 2
    shim.compress = lambda data, mode=None, **_: subprocess.run(
        ["node", "-e", JS], input=data, stdout=subprocess.PIPE, check=True
    ).stdout
    sys.modules["brotli"] = shim

from fontTools import subset  # noqa: E402
from fontTools.ttLib import TTFont  # noqa: E402
from fontTools.varLib import instancer  # noqa: E402

text = (FONTS / "charset.txt").read_text("utf-8")
font = TTFont(sys.argv[1])
options = subset.Options(flavor="woff2", layout_features=["kern", "palt", "calt", "ccmp", "locl", "mark"])
cut = subset.Subsetter(options)
cut.populate(text=text + " ")
cut.subset(font)
font = instancer.instantiateVariableFont(font, {"wght": (400, 700)})
font.flavor = "woff2"
out = FONTS / "noto-sans-tc.woff2"
font.save(out)
lacking = sorted(set(text) - {chr(c) for c in font.getBestCmap()})
print(f"{out.name}: {out.stat().st_size:,} bytes; drawn with a system font: {''.join(lacking)}".encode("utf-8").decode(sys.stdout.encoding or "utf-8", "replace"))
