# Brasa Steak — materiais de portfólio

A demonstração percorre a apresentação gastronômica, o cardápio, a personalização, a compra e a conta do cliente. Todos os estados foram alcançados na interface original, em contextos isolados de navegador e com dados fictícios.

| Pasta | Conteúdo |
| --- | --- |
| [screenshots/desktop](screenshots/desktop) | Capturas originais PNG em 3840 × 2160 |
| [screenshots/mobile](screenshots/mobile) | Capturas originais PNG em 1170 × 2532 |
| [videos](videos) | Jornadas completas em MP4 sem áudio |
| [mockups](mockups) | Monitor e smartphone com capturas reais e fundo transparente |
| [animations](animations) | Apresentação de dispositivos com loop em MP4 e WebM transparente |
| [templates](templates) | Molduras separadas e coordenadas das duas telas |
| [reports](reports) | Inventário, manifesto técnico, capítulos, revisão e matriz de cobertura |
| [scripts](scripts) | Jornada Brasa Steak, motor de captura, exportação e verificação |

## Uso no portfólio

Os vídeos podem ser associados aos pôsteres `brasa-steak-desktop-01-hero.png` e `brasa-steak-mobile-01-hero.png`. Para a apresentação de dispositivos, o WebM conserva alpha. O MP4 acompanha o mesmo loop com fundo sólido. Os links, capítulos e medidas exatas estão no [relatório](reports/validation-report.md).

## Reproduzir a captura

Na raiz do projeto, execute `npm run build` e mantenha `npm run preview` aberto em `127.0.0.1:4173`. A captura reutiliza Playwright Core e Sharp instalados para as ferramentas do projeto. Em outro projeto, essas bibliotecas podem ser instaladas em `portfolio-assets/scripts/` com `npm install --prefix portfolio-assets/scripts playwright-core sharp`.

O Edge Chromium é selecionado no Windows. Defina `BRASA_BROWSER_PATH` para usar um executável alternativo. Os scripts usam FFmpeg e FFprobe em `scripts/tools/`. Defina `PORTFOLIO_FFMPEG` e `PORTFOLIO_FFPROBE` para apontar a outras instalações.

```powershell
node portfolio-assets/scripts/capture.mjs inspect both
node portfolio-assets/scripts/inventory.mjs
node portfolio-assets/scripts/capture.mjs pilot desktop
node portfolio-assets/scripts/capture.mjs stills both
node portfolio-assets/scripts/capture.mjs video both
node portfolio-assets/scripts/showcase.mjs both
node portfolio-assets/scripts/review.mjs all
node portfolio-assets/scripts/playback-check.mjs
node portfolio-assets/scripts/playback-check.mjs --main --full
node portfolio-assets/scripts/report.mjs
```

O modo `inspect` percorre as jornadas sem gerar imagens. Confira o movimento no piloto antes das exportações principais. Os modos de captura aceitam `desktop`, `mobile` ou `both`. Em caso de interrupção, retome pelo dispositivo e formato pendentes. Os vídeos são codificados enquanto os quadros são capturados e só recebem o nome final após o encerramento do encoder. Relatórios intermediários e folhas de revisão ficam em `.work/`.

Com acesso de rede ao iframe do Google Maps, defina `PORTFOLIO_LIVE_MAP=1` para aguardar seu carregamento antes do encerramento. Para trocar apenas o encerramento, gere `stills both` e `map-tail both` em uma saída de revisão, depois passe o caminho dessa revisão para `refresh-maps.mjs`. A automação arquiva a primeira tomada antes de atualizar os materiais finais.

O motor genérico está em `capture-engine.mjs`. Adapte `brasa-journey.mjs` para definir outras rotas, seletores, ações, formulários e estados demonstrativos. Configure resolução, escala, taxa de quadros, qualidade e ritmo em `config.mjs`. As variáveis `PORTFOLIO_URL`, `PORTFOLIO_NAME`, `PORTFOLIO_OUTPUT` e `PORTFOLIO_PACE` substituem os padrões. Ajuste os pares de estados e o enquadramento das telas em `showcase.mjs`. A apresentação usa 3 s de permanência e 0,6 s de transição dentro das telas.

O inventário e o manifesto da BRASA STEAK partem da jornada registrada nesta produção. A validação compara os hashes de produção com `reports/production-before.json`. Para outra captura, gere uma nova base de hashes antes de começar.
