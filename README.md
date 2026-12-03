# Jacquard · Guia Visual de Tecidos

Guia visual e pesquisável de 85 tecidos para corte e costura: foto, textura, caimento, ligamento, composição, gramatura, encolhimento, parâmetros de costura e dicas de bancada.

- Busca instantânea (sem diferenciar acentos) e filtros por grupo, nível, elasticidade e uso
- Ficha de cada tecido com link próprio (`#/25`)
- Botão **Salvar como imagem** para compartilhar a ficha aberta

Site estático (`index.html` + `data.json` + `img/`), publicado com GitHub Pages.

Nome em homenagem a Joseph Marie Jacquard (1804), inventor do tear que programa o desenho do tecido por cartões perfurados.

## Recursos
- **Comparar:** até 3 tecidos lado a lado (`#/comparar/1,25,60`).
- **Uso offline / app:** botão "Baixar para usar offline" guarda o guia no aparelho; também pode ser instalado na tela inicial do celular.
- Ao trocar uma imagem mantendo o mesmo nome, aumente `V` em `sw.js` (ex.: `jq-v3`) e em `index.html` (`caches.open("jq-v2")`) para o app atualizar o cache.
