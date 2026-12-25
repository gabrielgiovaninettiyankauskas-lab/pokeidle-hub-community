import hashlib
import json
import stat
import struct
import sys
import zipfile
from pathlib import Path

import base64
import subprocess
import tempfile
version="1.3.3"
folder=Path(sys.argv[2])
base=Path(sys.argv[1])
target=Path("PokeIdle_Hub_Community_1.3.3.zip")
prefix="PokeIdle Hub Community/"
protected={"community-entry.js","update-controller.js","update-core.js"}
def check(ok):
    if not ok: raise ValueError("Pacote divergente")
def sha(data):
    return hashlib.sha256(data).hexdigest()
def metadata(n):
    info=zipfile.ZipInfo(n,(2026,12,25,12,0,0))
    info.create_system=0
    info.external_attr=32
    info.compress_type=zipfile.ZIP_STORED
    return info
check(sha(base.read_bytes())=="d6a4271b37a592b6581d3a77f671d6fd2b6bae0505cd1490ff5013507cfe5e98")
manifest=folder/"manifest-1.3.3.json"
bundle=folder/"hub-update-1.3.3.json"
check(sha(bundle.read_bytes())=="a573fae39eb16aa3026a0b5d4029a19e2db27f5c1078896080db94af74166b62")
# Use the original verifier from the hash-pinned base to check the signature,
# version, per-file hashes, expected download URL and file paths.
with zipfile.ZipFile(base) as z, tempfile.TemporaryDirectory() as tmp:
    module=Path(tmp)/"update-core.cjs"
    module.write_bytes(z.read(prefix+"resources/app/update-core.js"))
    subprocess.run(["node","-e", """
    const core=require(process.argv[1]),fs=require("node:fs");
    const meta=core.envelope(fs.readFileSync(process.argv[2]));
    if(meta.version!=="1.3.3"||core.decode(fs.readFileSync(process.argv[3]),meta).size!==100)process.exit(1);
    """,str(module.resolve()),str(manifest),str(bundle)], check=True)
    hashes={n[len(prefix):]:sha(z.read(n)) for n in z.namelist() if n.startswith(prefix) and not n.endswith("/") and n!=prefix+"SHA256_ARQUIVOS.txt"}
    old={n:z.read(prefix+"resources/app/"+n) for n in protected}
temp=tempfile.TemporaryDirectory()
overlay=Path(temp.name)/"overlay.zip"
with zipfile.ZipFile(overlay,'w') as z:
    for f in json.loads(bundle.read_bytes())["files"]:
        p="resources/app/"+f["name"]
        data=base64.b64decode(f["data"],validate=True)
        check(sha(data)==f["sha256"])
        hashes[p]=sha(data)
        z.writestr(metadata(prefix+p),data)
    info=(folder/"LEIA-ME.txt").read_bytes()
    z.writestr(metadata(prefix+"LEIA-ME.txt"),info)
    hashes["LEIA-ME.txt"]=sha(info)
    z.writestr(metadata(prefix+"SHA256_ARQUIVOS.txt"),"".join(hashes[n]+"  "+n+"\n" for n in sorted(hashes)).encode())
def add_files(src, replacements):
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
    check(json.loads(z.read(prefix+'resources/app/package.json'))['version']=='1.3.3')
    hashes=z.read(prefix+'SHA256_ARQUIVOS.txt').decode().splitlines()
    check(len(hashes)==len(z.namelist())-1)
    for line in hashes:
        expected,n=line.split('  ',1)
        check(sha(z.read(prefix+n))==expected)
digest=sha(target.read_bytes())
print(target.name,target.stat().st_size,digest)
temp.cleanup()
with zipfile.ZipFile(target) as z:
    for n,data in old.items(): check(z.read(prefix+"resources/app/"+n)==data)
    for f in json.loads(bundle.read_bytes())["files"]:
        check(sha(z.read(prefix+'resources/app/'+f['name']))==f['sha256'])
items=[target,bundle,manifest,folder/'NOTAS_1.3.3.md',folder/'ROLLBACK_1.3.3.md']
Path('SHA256_1.3.3.txt').write_bytes(''.join(sha(item.read_bytes())+"  "+item.name+"\n" for item in items).encode())
