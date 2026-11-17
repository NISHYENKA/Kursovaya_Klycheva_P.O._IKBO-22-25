from pathlib import Path
r=Path(__file__).resolve().parents[1]/'assets'
data=(r/'data.js').read_text(encoding='utf-8').replace('export const','const')
store=(r/'store.js').read_text(encoding='utf-8').replace('export function','function')
main='\n'.join(l for l in (r/'main.js').read_text(encoding='utf-8').splitlines() if not l.startswith('import '))
(r/'offline.js').write_text('/* Generated from ES modules; rebuild with tools/build-offline.py. */\n(()=>{\n'+data+store+main+'\n})();',encoding='utf-8')
