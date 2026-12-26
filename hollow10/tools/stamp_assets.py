"""Stamp the Jubilee Valley copyright notice into the shipped assets.

Usage (from hollow10/ or anywhere):
    python3 tools/stamp_assets.py

- music/*.mp3: ID3v2.3 tags (title, artist, album, copyright, comment) are
  written by ffmpeg with -c copy, so the audio data is untouched. The full
  masters in assets/music/originals/ are not changed.
- art/*.jpg: one XMP block (APP1) is inserted after the JFIF header. The
  picture data is untouched and no bytes are re-encoded.
- Idempotent: a file that already carries "Jeremiah Lee" is skipped.

The build (build.py) fails if a shipped art or music file has no stamp, or if
the built page has lost its licence comment.
"""
from pathlib import Path
import struct
import subprocess
import sys
import tempfile

FORCE = '--force' in sys.argv

ROOT = Path(__file__).resolve().parent.parent
ART = ROOT / 'assets' / 'art'
MUSIC = ROOT / 'assets' / 'music'
MARK = 'Jeremiah Lee'
MARK_BYTES = (MARK.encode('utf-8'), MARK.encode('utf-16-le'), MARK.encode('utf-16-be'))

OWNER = 'Jeremiah Lee — Dexia Digi'
COPYRIGHT = ('© 2026 Jeremiah Lee — Dexia Digi. All rights reserved. '
             'Jubilee Valley (LICENSE-ASSETS.md).')
ALBUM = 'Jubilee Valley (Original Game Soundtrack)'
COMMENT = ('Made locally on a Mac with the ACE Music V1 Flash model in December 2026. '
           'See CREDITS.md and MUSIC-PROVENANCE.md.')
WEB = 'https://jubilee-valley.pages.dev/use.html'

# File -> track name (the names in CREDITS.md).
# Matches the 24 December trim table: prompt 4 (Market Row) is hall.mp3 and
# prompt 10 (Beacons & Lamplight, live-show swing) is stage.mp3.
TRACKS = {
    'title.mp3': 'Jubilee Valley',
    'porch.mp3': 'The Last Train Home',
    'town.mp3': 'Valley Road',
    'hall.mp3': 'Market Row',
    'night.mp3': 'Firefly Nights',
    'lake.mp3': 'Stillwater Lake',
    'coast.mp3': 'Gullwing Coast',
    'race.mp3': 'Harvest Hill',
    'mine.mp3': 'Salt Mine',
    'stage.mp3': 'Beacons & Lamplight',
}
XMP_HEADER = b'http://ns.adobe.com/xap/1.0/\x00'


def has_mark(data):
    return any(b in data for b in MARK_BYTES)


def esc(text):
    return (text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;'))


def xmp_packet(name):
    title = esc(name)
    owner = esc(OWNER)
    rights = esc(COPYRIGHT)
    xml = f'''<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/">
 <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:Description rdf:about=""
    xmlns:dc="http://purl.org/dc/elements/1.1/"
    xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"
    xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/">
   <dc:format>image/jpeg</dc:format>
   <dc:title><rdf:Alt><rdf:li xml:lang="x-default">{title}</rdf:li></rdf:Alt></dc:title>
   <dc:creator><rdf:Seq><rdf:li>{owner}</rdf:li></rdf:Seq></dc:creator>
   <dc:rights><rdf:Alt><rdf:li xml:lang="x-default">{rights}</rdf:li></rdf:Alt></dc:rights>
   <xmpRights:Marked>True</xmpRights:Marked>
   <xmpRights:WebStatement>{WEB}</xmpRights:WebStatement>
   <photoshop:Credit>Jubilee Valley — {owner}</photoshop:Credit>
  </rdf:Description>
 </rdf:RDF>
</x:xmpmeta>
<?xpacket end="w"?>'''
    return xml.encode('utf-8')


def stamp_jpg(path):
    data = path.read_bytes()
    if has_mark(data):
        return False
    if data[:2] != b'\xff\xd8':
        raise SystemExit(f'{path.name}: not a JPEG file')
    payload = XMP_HEADER + xmp_packet(path.stem)
    if len(payload) + 2 > 65533:
        raise SystemExit(f'{path.name}: XMP block is too big')
    segment = b'\xff\xe1' + struct.pack('>H', len(payload) + 2) + payload
    # Insert after the leading APPn segments (JFIF and any Exif block).
    at = 2
    while at + 4 <= len(data) and data[at] == 0xFF and 0xE0 <= data[at + 1] <= 0xEF:
        at += 2 + int.from_bytes(data[at + 2:at + 4], 'big')
    path.write_bytes(data[:at] + segment + data[at:])
    return True


def stamp_mp3(path):
    data = path.read_bytes()
    if has_mark(data) and not FORCE:
        return False
    title = TRACKS.get(path.name, path.stem)
    with tempfile.TemporaryDirectory() as tmp:
        out = Path(tmp) / path.name
        subprocess.run([
            'ffmpeg', '-y', '-loglevel', 'error', '-i', str(path),
            '-map', '0:a', '-c', 'copy', '-map_metadata', '-1',
            '-metadata', f'title={title}',
            '-metadata', f'artist={OWNER}',
            '-metadata', f'album={ALBUM}',
            '-metadata', f'copyright={COPYRIGHT}',
            '-metadata', f'comment={COMMENT}',
            '-id3v2_version', '3', str(out),
        ], check=True)
        path.write_bytes(out.read_bytes())
    return True


def main():
    art = sorted(ART.glob('*.jpg'))
    music = sorted(MUSIC.glob('*.mp3'))
    if not art or not music:
        raise SystemExit('No art or music files found under assets/')
    if FORCE:
        print('Force mode: every file is re-stamped.')
    n_art = sum(stamp_jpg(p) for p in art)
    n_mp3 = sum(stamp_mp3(p) for p in music)
    print(f'Stamped {n_art} of {len(art)} pictures (XMP) and {n_mp3} of {len(music)} tracks (ID3).')


if __name__ == '__main__':
    main()
