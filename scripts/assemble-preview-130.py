"""Build the preview from the project's original portable ZIP and a verified overlay.
Re-use each original compressed record so the result is identical across platforms.
"""
import hashlib
import json
import stat
import struct
import sys
import zipfile
from pathlib import Path

folder = Path("updates/preview/1.3.0")
meta = json.loads((folder/"manifest-preview.json").read_text(encoding='utf-8'))
base = Path(sys.argv[1])
overlay = folder/"Hub_1.3.0_Preview_Update.zip"
target = Path("PokeIdle_Hub_Community_1.3.0_Previa.zip")
prefix = "PokeIdle Hub Community/"
protected = {"community-entry.js", "update-controller.js", "update-core.js"}
def check(ok):
    if not ok:
        raise ValueError("Falha na verificação da prévia 1.3.0")
def sha(data):
    return hashlib.sha256(data).hexdigest()
def add_files(src, replacements):
    check(sha(src.read_bytes()) == (meta["overlay"] if replacements else
        "d6a4271b37a592b6581d3a77f671d6fd2b6bae0505cd1490ff5013507cfe5e98"))
    with zipfile.ZipFile(src) as z, src.open('rb') as file:
        check(z.testzip() is None)
        items = z.infolist()
        check(len({v.filename.casefold() for v in items}) == len(items))
        offsets = sorted([v.header_offset for v in items]+[z.start_dir])
        ends = dict(zip(offsets, offsets[1:]))
        file.seek(z.start_dir)
        for info in items:
            head = file.read(46)
            check(head[:4] == b'PK\x01\x02')
            tail = file.read(sum(struct.unpack_from('<HHH',head,28)))
            if info.is_dir() or not info.filename.startswith(prefix):
                check(not replacements)
                continue
            n=info.filename
            check(not stat.S_ISLNK(info.external_attr >> 16) and not info.flag_bits & 1)
            check('..' not in n.split('/') and '\\' not in n and ':' not in n)
            if replacements:
                check(n in (prefix+'LEIA-ME.txt',prefix+'SHA256_ARQUIVOS.txt')
                      or n.startswith(prefix+'resources/app/') and Path(n).name not in protected)
            records[n]=(src,info.header_offset,ends[info.header_offset],head+tail)
records={}
add_files(base,False)
add_files(overlay,True)
check(len(records)==len({n.casefold() for n in records})<65535)
central=[]
with target.open('wb') as dest,base.open('rb') as b,overlay.open('rb') as u:
    for n,(src,start,end,record) in sorted(records.items()):
        f=u if src==overlay else b
        f.seek(start)
        central.append(record[:42]+struct.pack('<I',dest.tell())+record[46:])
        raw=f.read(end-start)
        check(raw[:4]==b'PK\x03\x04')
        dest.write(raw)
    offset=dest.tell()
    dest.writelines(central)
    dest.write(struct.pack('<4s4H2IH',b'PK\x05\x06',0,0,len(records),len(records),dest.tell()-offset,offset,0))
with zipfile.ZipFile(target) as z:
    check(z.testzip() is None)
    check(json.loads(z.read(prefix+'resources/app/package.json'))['version']=='1.3.0')
    hashes=z.read(prefix+'SHA256_ARQUIVOS.txt').decode().splitlines()
    check(len(hashes)==len(z.namelist())-1)
    for line in hashes:
        expected,n=line.split('  ',1)
        check(sha(z.read(prefix+n))==expected)
digest=sha(target.read_bytes())
print(target.name,target.stat().st_size,digest)
check(digest==meta["portable"])
