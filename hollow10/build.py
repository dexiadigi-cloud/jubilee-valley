from pathlib import Path
import base64,json,subprocess,os,re,hashlib,shutil
os.chdir(Path(__file__).parent)
bin=Path('node_modules/.bin')/('esbuild.cmd' if os.name=='nt' else 'esbuild')
subprocess.run([str(bin),'src/main.js','--bundle','--minify','--format=iife','--outfile=game.js'],check=True)
fonts=''
for font,file in [('Fat','lilita-one'),('Body','fredoka'),('Title','luckiest-guy')]:
 fonts+='@font-face{font-family:'+font+';src:url(data:font/woff2;base64,'+base64.b64encode(Path(f'assets/{file}.woff2').read_bytes()).decode()+')}\n'
# Pictures stay as files beside the page (art/<key>.jpg) so the page stays
# small on phones. The page only lists their keys; artImg.js loads them.
art=sorted(Path('assets/art').glob('*.jpg'))
easy=base64.b64encode(Path('assets/atkinson-hyperlegible.woff2').read_bytes()).decode()
game=re.sub('</script',r'<\\/script',Path('game.js').read_text(encoding='utf-8'),flags=re.I)
html=Path('template.html').read_text(encoding='utf-8').replace('%FONTS%',fonts).replace('%EASY%',easy).replace('%ART%',json.dumps([f.stem for f in art],separators=(',',':'))).replace('%CODE%',game)
output=Path('../Jubilee-Valley.html')
temp=output.with_suffix('.tmp')
temp.write_text(html,encoding='utf-8')
temp.replace(output)
# Offline app files sit beside the page so the browser can install it.
# The cache hash covers the page, the rendered music and the pictures, so a
# new file replaces the old cache.
music=sorted(Path('assets/music').glob('*.mp3'))
digest=hashlib.sha256(html.encode('utf-8')+b''.join(f.read_bytes() for f in music)+b''.join(f.read_bytes() for f in art)).hexdigest()[:10]
outdir=output.parent
src=Path('pwa/jubilee')
artlist=','.join("'art/"+f.stem+".jpg'" for f in art)
shutil.copyfile(src/'manifest.webmanifest',outdir/'manifest.webmanifest')
(outdir/'sw.js').write_text((src/'sw.js').read_text(encoding='utf-8').replace('%HASH%',digest).replace('%ART%',artlist),encoding='utf-8')
for name in ('icon-180.png','icon-192.png','icon-512.png'):
 shutil.copyfile(Path('pwa')/name,outdir/name)
mdir=outdir/'music'
mdir.mkdir(exist_ok=True)
for f in music:
 shutil.copyfile(f,mdir/f.name)
adir=outdir/'art'
adir.mkdir(exist_ok=True)
names={f.name for f in art}
for old in adir.glob('*.jpg'):
 if old.name not in names:
  old.unlink()
for f in art:
 shutil.copyfile(f,adir/f.name)
print('Built Jubilee-Valley.html', output.stat().st_size, 'bytes, cache', digest, ',', len(music), 'music files,', len(art), 'art files')
