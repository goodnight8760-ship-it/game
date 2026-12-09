import pathlib,base64,io
from PIL import Image,ImageFilter
d=pathlib.Path(__file__).parent/'src'
g=pathlib.Path(__file__).parent/'gen'
im=[]
for f in sorted(g.glob('*.png')):
    if f.stem.endswith('_200'):continue
    i=Image.open(f).convert('RGB').resize((272,272),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,60,2));b=io.BytesIO();i.save(b,'JPEG',quality=74)
    im.append(f"'{f.stem}':'data:image/jpeg;base64,"+base64.b64encode(b.getvalue()).decode()+"'")
js='const IMG={'+','.join(im)+'};\n'+'\n'.join((d/f).read_text() for f in ['art.js','paint.js','data.js','engine.js','ui.js','vfx.js'])
bgs=''.join(f"--bg-{f.stem}:url(data:image/jpeg;base64,{base64.b64encode(f.read_bytes()).decode()});" for f in sorted((pathlib.Path(__file__).parent/'bg').glob('*.jpg')))
html=(d/'shell.html').read_text().replace('</head>','<style>:root{'+bgs+'}</style>\n</head>',1).replace('/*JS*/','(()=>{\n'+js+'\n})();')
(pathlib.Path(__file__).parent/'index.html').write_text(html)
print(len(html))
