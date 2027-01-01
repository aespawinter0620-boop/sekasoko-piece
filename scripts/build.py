"""Build the web distribution and a separate portable PC HTML from identical sources."""
from argparse import ArgumentParser
from pathlib import Path
import base64
import json
import re
import gzip
import hashlib
import mimetypes
import subprocess

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src"
OUTPUT = ROOT / "index.html"


def portable_wrapper(html, encoded):
    head=html.split('<style>',1)[0]
    template=(SOURCE/'boot.html').read_text()
    css=(SOURCE/'hud-correction.css').read_text()+template.split('<style>',1)[1].split('</style>',1)[0]
    body=template.split('<body>',1)[1].split('<script>',1)[0]
    package=json.loads((ROOT/'package.json').read_text());display='VER.'+package['version'].split('.')[2].zfill(3)+('.'+package['version'].split('.')[3] if len(package['version'].split('.'))>3 else '')
    icon='data:image/png;base64,'+base64.b64encode((ROOT/'assets/icons/apple-touch-icon.png').read_bytes()).decode('ascii')
    body=body.replace('__TOUCH_ICON__',icon).replace('__DISPLAY_VERSION__',display).replace('id="status"','id="portableLoading"').replace('起動の準備を確認中…','起動しています…').replace('ゲームデータをこの端末に保存するよ。プレイ記録はそのまま使える。','PC保存版 · このファイルだけで遊べるよ。')
    loader=(SOURCE/'portable-loader.js').read_text()
    return (head+'<style>'+css+'</style></head><body>'+body+'<script type="application/octet-stream" id="portablePayload">').encode()+encoded+('</script><script>'+loader+'</script></body></html>').encode()



def decode_archive(encoded):
    lookup = {byte: i for i, byte in enumerate(b for b in range(1, 128) if b not in (13, 60))}
    decoded = bytearray()
    buffer = bits = 0
    value = -1
    for byte in encoded:
        digit = lookup[byte]
        if value < 0:
            value = digit
            continue
        value += digit * 125
        buffer |= value << bits
        bits += 13 if value & 8191 > 7432 else 14
        while bits >= 8:
            decoded.append(buffer & 255)
            buffer >>= 8
            bits -= 8
        value = -1
    if value >= 0:
        decoded.append((buffer | value << bits) & 255)
    return gzip.decompress(decoded)


def hud_template(html):
    return html.replace("<style>", "<script>"+(SOURCE/"hud-correction.js").read_text()+"</script><style>"+(SOURCE/"hud-correction.css").read_text(), 1)


def assemble_game():
    html = hud_template((SOURCE / "shell.html").read_text(encoding="utf-8"))
    for marker, filename in (("ENGINE_SOURCE", "engine.js"), ("STORAGE_SOURCE", "storage.js"), ("UI_SOURCE", "ui.js")):
        token = f"<!-- {marker} -->"
        if html.count(token) != 1:
            raise ValueError(f"Expected exactly one {token} in src/shell.html")
        javascript = (SOURCE / filename).read_text(encoding="utf-8")
        if filename == "ui.js":
            javascript = javascript.replace("// ABILITY_UI_SOURCE", (SOURCE / "ability-ui.js").read_text(encoding="utf-8"))
            javascript = javascript.replace("// BACKUP_UI_SOURCE", (SOURCE / "backup-ui.js").read_text(encoding="utf-8"))
            javascript = javascript.replace("// UI_ICONS_SOURCE", (SOURCE / "ui-icons.js").read_text(encoding="utf-8"))
            showcase = (SOURCE / "showcase.js").read_text(encoding="utf-8")
            placement = json.loads((ROOT / "assets/showcase/awakening/v03/placement-v03.json").read_text(encoding="utf-8"))
            showcase = showcase.replace("// SHOWCASE_DECORATION_SOURCE", "const SHOWCASE_DECORATION = Object.freeze(" + json.dumps(placement, ensure_ascii=False, separators=(",", ":")) + ");")
            javascript = javascript.replace("// SHOWCASE_SOURCE", showcase)
            javascript = javascript.replace("// WD_UI_SOURCE", (SOURCE / "royal-ui.js").read_text(encoding="utf-8") + "\n" + (SOURCE / "wd-ui.js").read_text(encoding="utf-8"))
            javascript = javascript.replace("// LIBRARY_UI_SOURCE", (SOURCE / "library-visuals.js").read_text(encoding="utf-8") + "\n" + (SOURCE / "library-ui.js").read_text(encoding="utf-8"))
            javascript = javascript.replace("// SUMMON_UI_SOURCE", "\n;\n".join((SOURCE / name).read_text(encoding="utf-8") for name in ["sister-motion.js","sister-extra-motion.js","commerce-motion.js","commerce-parts.js","summon-media.js","summon-ten.js","summon-common.js","summon-compose.js","summon-connect.js","summon-animation.js","summon-ui.js"]))
            javascript = javascript.replace("// SHOP_UI_SOURCE", "\n;\n".join((SOURCE / name).read_text(encoding="utf-8") for name in ["shop-visuals.js","shop-media.js","shop-sale.js","shop-ui.js","items-ui.js","ambient-ui.js"]))
            javascript = javascript.replace("// DEVELOPMENT_UI_SOURCE", (SOURCE / "development-ui.js").read_text(encoding="utf-8"))
            javascript = javascript.replace("// EXPEDITION_UI_SOURCE", (SOURCE / "expedition-ui.js").read_text(encoding="utf-8"))
            home = (SOURCE / "home-guide-motion.js").read_text(encoding="utf-8") + "\n" + (SOURCE / "home-motion.js").read_text(encoding="utf-8") + "\n" + (SOURCE / "home-ui.js").read_text(encoding="utf-8")
            guide = json.loads((ROOT / "assets/home/guide/00070/rig-v01.json").read_text(encoding="utf-8"))
            home = home.replace("null; // HOME_GUIDE_DATA", json.dumps(guide, ensure_ascii=False, separators=(",", ":")) + ";")
            javascript = javascript.replace("// HOME_UI_SOURCE", home)

        html = html.replace(token, "<script>\n" + javascript + "\n</script>")
    return html

ASSET = re.compile(r"assets/[^\s'\"<>?()]+\.(?:webp|png|ico|json|svg)(?:\?[^\s'\"<>()]*)?")
def inline_game(html):
    def embed(match):
        asset = ROOT / match.group().split('?',1)[0]
        if not asset.is_file():
            return match.group()
        mime=mimetypes.guess_type(asset.name)[0] or 'application/octet-stream'
        return 'data:'+mime+';base64,'+base64.b64encode(asset.read_bytes()).decode('ascii')
    return ASSET.sub(embed,html)

def render(portable=True):
    html=inline_game(assemble_game())
    raw = html.encode("utf-8")
    if not portable or len(raw) < 100 * 1024 * 1024:
        return raw
    # Keep the existing portable encoding and every original media byte.
    # PC archives are separate release assets, outside Git and initial web save.
    alphabet = bytes(i for i in range(1, 128) if i not in (13, 60))
    encoded = bytearray()
    buffer = bits = 0
    archive = bytearray(gzip.compress(raw, compresslevel=9, mtime=0))
    archive[9] = 255  # Stable gzip OS header across supported Python versions.
    for byte in archive:
        buffer |= byte << bits
        bits += 8
        if bits > 13:
            value = buffer & 8191
            take = 13 if value > 7432 else 14
            if take == 14:
                value = buffer & 16383
            buffer >>= take
            bits -= take
            encoded.extend((alphabet[value % 125], alphabet[value // 125]))
    if bits:
        encoded.append(alphabet[buffer % 125])
        if bits > 7 or buffer > 124:
            encoded.append(alphabet[buffer // 125])
    result = portable_wrapper(html, encoded)
    return result


def web_build():
    package=json.loads((ROOT/'package.json').read_text());version=package['version'];parts=version.split('.');base=int(parts[2]);sequence=base*1000+(int(parts[3]) if len(parts)>3 else 0);display=f'VER.{base:03d}'+('.'+parts[3] if len(parts)>3 else '')
    files={};blobs={}
    def add(data,extension,mime):
        sha=hashlib.sha256(data).hexdigest();url='runtime/'+sha+extension
        files[url]={'url':url,'sha256':sha,'size':len(data),'type':mime};blobs[url]=data;return url
    paths={}
    def external(match):
        path=match.group().split('?',1)[0];asset=ROOT/path
        if not asset.is_file():return match.group()
        result=add(asset.read_bytes(),asset.suffix,mimetypes.guess_type(asset.name)[0] or 'application/octet-stream');paths[path]=result;return result
    game=ASSET.sub(external,assemble_game()).encode('utf-8');game_url=add(game,'.html','text/html; charset=utf-8')
    worker=(SOURCE/'offline-worker.js').read_bytes();add(worker,'.js','text/javascript; charset=utf-8')
    boot=hud_template((SOURCE/'boot.html').read_text()).replace('// BOOT_SOURCE',(SOURCE/'boot.js').read_text())
    replacements={'__VERSION__':version,'__DISPLAY_VERSION__':display,'__SEQUENCE__':str(sequence),'__TOUCH_ICON__':paths['assets/icons/apple-touch-icon.png'],'__FAVICON__':paths['assets/icons/favicon-32x32.png']}
    for key,value in replacements.items():boot=boot.replace(key,value)
    boot=boot.encode('utf-8');boot_url=add(boot,'.html','text/html; charset=utf-8')
    ordered=[files[boot_url],files[game_url]]+[v for k,v in sorted(files.items())if k not in [boot_url,game_url]]
    record={'format':1,'gameId':'sekasoko-piece','version':version,'displayVersion':display,'sequence':sequence,'loader':2,'game':game_url,'boot':boot_url,'files':ordered,'totalBytes':sum(f['size']for f in ordered)}
    record['build']=hashlib.sha256(json.dumps(record,sort_keys=True,separators=(',',':')).encode()).hexdigest()
    manifest=(json.dumps(record,ensure_ascii=False,separators=(',',':'))+'\n').encode('utf-8')
    return {'index.html':boot,'manifest.json':manifest,'sw.js':worker},blobs,record

def main():
    parser=ArgumentParser(description=__doc__);parser.add_argument('--check',action='store_true');parser.add_argument('--prepare',action='store_true',help='Materialize only ignored runtime files for CI');parser.add_argument('--pc',action='store_true',help='Generate the separate PC portable HTML')
    args=parser.parse_args();generated,blobs,m=web_build();pc=ROOT/'dist'/('sekasoko_piece_ver'+m['displayVersion'].removeprefix('VER.').replace('.','_')+'.html')
    if args.check:
        for path,data in generated.items():
            if not (ROOT/path).is_file()or(ROOT/path).read_bytes()!=data:parser.exit(1,path+' is out of date. Run npm run build.\n')
        for path,data in blobs.items():
            if not (ROOT/path).is_file()or hashlib.sha256((ROOT/path).read_bytes()).digest()!=hashlib.sha256(data).digest():parser.exit(1,'Missing or inconsistent runtime file: '+path+'\n')
        if pc.exists():
            actual=pc.read_bytes();packed=re.search(rb'<script type="application/octet-stream" id="portablePayload">([^<]*)</script>',actual);expected=render(portable=False)
            if (decode_archive(packed[1])if packed else actual)!=expected:parser.exit(1,'PC HTML differs from the same source/media.\n')
            if packed and actual!=portable_wrapper(expected.decode('utf-8'),packed[1]):parser.exit(1,'PC HTML loader/header differs from source.\n')
        tracked=subprocess.check_output(['git','ls-files','-z'],cwd=ROOT).decode().split('\0')
        for path in tracked:
            file=ROOT/path
            if path and file.is_file()and file.stat().st_size>=100*1024*1024:parser.exit(1,'Git-managed file exceeds 100MiB: '+path+'\n')
        print('Web files and optional PC HTML match the same source/media;',len(m['files']),'content files,',m['totalBytes'],'bytes')
        return
    if not args.pc or args.prepare:
        for path,data in blobs.items():target=ROOT/path;target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes(data)
    if not args.prepare and not args.pc:
        for path,data in generated.items():(ROOT/path).write_bytes(data)
    if args.pc:
        pc.parent.mkdir(exist_ok=True);pc.write_bytes(render());print('Built PC HTML:',pc.name,pc.stat().st_size,'bytes')
    print('Web game data:',len(m['files']),'files,',m['totalBytes'],'bytes; boot',len(generated['index.html']),'bytes')
if __name__=='__main__':main()
