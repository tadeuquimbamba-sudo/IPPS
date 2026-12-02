# IPPS-ME: Sistema de Notas (PWA)

Aplicação do Instituto Politécnico Privado Sócrates, Malanje, para os alunos registarem e consultarem as suas notas no próprio aparelho. Funciona no telemóvel, pode ser instalada como app e continua a abrir sem Internet depois da primeira visita.

## Ficheiros

- `index.html` - aplicação principal.
- `alunos.json` - relação nominal (turmas e nomes dos alunos). Para atualizar as turmas, edita só este ficheiro.
- `manifest.webmanifest` - nome, cores, modo de apresentação e ícones PWA.
- `sw.js` - Service Worker com cache da aplicação e fallback offline.
- `atualizar_versao.py` - atualiza a versão do cache. Deve ser executado antes de cada publicação.
- `robots.txt` - pede aos motores de pesquisa que não indexem o site.
- `ips-logo.png` - logótipo do IPPS.
- `dev.jpg` - fotografia usada na secção Desenvolvedor.
- `icon-192.png`, `icon-512.png` - ícones da aplicação.
- `icon-maskable-512.png` - ícone adaptável para launchers Android (fundo branco a cobrir todo o quadrado).
- `favicon-32.png` - símbolo do IPPS para os separadores do navegador.

## Publicação no Netlify

1. Executar `python3 atualizar_versao.py` (isto garante que os alunos recebem a versão nova, incluindo `alunos.json`).
2. Extrair o ZIP.
3. Carregar **todo o conteúdo desta pasta** para o deploy do Netlify (não apenas o `index.html`).
4. Confirmar que o site abre por HTTPS.
5. Abrir o endereço no Chrome Android e usar o botão **Instalar app** quando aparecer. Se não aparecer, abrir o menu do Chrome e escolher “Instalar app” ou “Adicionar ao ecrã inicial”.

Todos os ficheiros devem permanecer na mesma raiz.

## Atualizar a relação nominal

1. Editar `alunos.json` (formato: curso → período → classe → turma → lista de nomes).
2. Executar `python3 atualizar_versao.py`.
3. Publicar de novo no Netlify.

## Funcionamento offline e dados

- A primeira abertura e a instalação exigem Internet. Depois, o Service Worker guarda a aplicação e a relação nominal para uso sem ligação.
- As notas ficam guardadas no armazenamento local do navegador/dispositivo. Não são sincronizadas entre aparelhos nem enviadas para qualquer servidor ou base de dados.
- Usar **Exportar cópia** regularmente e guardar o ficheiro JSON num local seguro. A aplicação lembra o aluno quando passam mais de 14 dias sem uma cópia.
- A importação só aceita ficheiros JSON gerados pela própria aplicação.
- A aplicação usa a fonte Times New Roman. Se o telemóvel não a tiver, usa a fonte com serifa do sistema.

## Privacidade

- O site não tem publicidade nem scripts de terceiros de anúncios.
- O site está marcado para não ser indexado pelos motores de pesquisa (`noindex` e `robots.txt`).
- A relação nominal só é mostrada turma a turma, através da navegação do curso, período, classe e turma.

## Facebook

A área “Desenvolvedor → Redes sociais” mantém o atalho para a página Facebook da Casi Art Soluções.

## Verificação

Depois do deploy real no domínio Netlify, confirmar a instalação e o funcionamento offline com Chrome DevTools (Lighthouse) ou no Chrome Android.
