# Agenda da Região

Shows, festas e eventos em Itapira, Mogi Mirim, Mogi Guaçu, Circuito das Águas e Campinas.

Site: https://williammcardoso.github.io/agenda-regiao/

- `index.html`: a página (sem dependências, só fontes do Google).
- `eventos.json`: os eventos. Uma busca automática diária do Claude atualiza este arquivo e envia para o GitHub.
- `manifest.webmanifest`, `sw.js`, `icon-*.png`: para instalar como app e abrir sem internet.

Formato de cada evento em `eventos.json`:

| campo | exemplo |
|---|---|
| id | `2026-12-20-chitaozinho-xororo` |
| titulo | `Chitãozinho & Xororó – Meninos de Roça` |
| data | `2026-12-20` |
| fim | `2026-12-31` (opcional: temporada de vários dias) |
| datas | `["2026-12-17","2026-12-19"]` (opcional: repetições) |
| hora | `20:00` ou vazio |
| cidade, local | `Campinas`, `Royal Palm Hall` |
| cat | show, festival, bar, reveillon, festa, natal, cultura, esporte, gastronomia, feira, infantil |
| porte | 3 grande, 2 médio, 1 pequeno |
| preco, link, fonte, obs | texto; link sempre `https://` |
| confirmado | `true` ou `false` |
| add | data em que entrou na agenda (marca "Novo") |
