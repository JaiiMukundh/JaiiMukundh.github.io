"""Rebuild the local file:// texture pack after changing the HDRI or material maps."""
from pathlib import Path
from base64 import b64encode
import json
folder=Path(__file__).parent
files={}
for f in sorted(folder.iterdir()):
    if f.suffix in ['.jpg','.hdr']:
        mime='image/jpeg' if f.suffix=='.jpg' else 'application/octet-stream'
        files['assets/'+f.name]='data:'+mime+';base64,'+b64encode(f.read_bytes()).decode()
(folder/'offline.js').write_text('window.portfolioAssets='+json.dumps(files)+';\n')
