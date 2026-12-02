"""Atualiza a versão do cache do service worker (sw.js).

Executar antes de cada publicação no Netlify:
    python3 atualizar_versao.py

Assim, os alunos recebem sempre a versão nova, incluindo alunos.json.
"""
import re
import datetime
from pathlib import Path

caminho = Path(__file__).parent / "sw.js"
texto = caminho.read_text(encoding="utf-8")
versao = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d-%H%M")
novo, n = re.subn(r"const CACHE_VERSION = '[^']*';", f"const CACHE_VERSION = '{versao}';", texto)
assert n == 1, "CACHE_VERSION não encontrado em sw.js"
caminho.write_text(novo, encoding="utf-8")
print("Versão do cache:", versao)
