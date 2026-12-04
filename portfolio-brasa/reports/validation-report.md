# Relatório de produção e validação — Brasa Steak

A captura foi realizada no preview de produção pelo Microsoft Edge Chromium e Playwright. O CDP capturou os quadros sem interface externa. O relógio virtual avançou os timers e o requestAnimationFrame da aplicação, enquanto a rolagem guiou os ScrollTriggers. As transições finitas de CSS foram sincronizadas pelo Web Animations API na sessão isolada. Planos estáticos receberam pausas de leitura.

Skills consultadas: Browser, UI/UX Pro Max, Frontend Atlas, GSAP ScrollTrigger e GSAP Performance. A conexão com o navegador integrado falhou, então a produção usou Playwright com Edge. FFmpeg e FFprobe foram obtidos como ferramentas auxiliares isoladas, sem mudar dependências do site. Sharp gerou as molduras, as composições e as folhas de revisão.

A inspeção mapeou 12 grupos comerciais e funcionais, 70 estados e 15 fragmentos. Foram produzidos 67 PNGs desktop (3840 × 2160), 68 mobile (1170 × 2532) e 38 composições (2160 × 1120). Os materiais finais de mídia ocupam 229,53 MiB.
A página apresenta 14 blocos comerciais e institucionais. A matriz distingue estados de interface, etapas e ações de compra, autenticação e conta.

| Arquivo | Resolução | Taxa | Quadros | Duração | Codec | Tamanho |
| --- | --- | --- | --- | --- | --- | --- |
| [brasa-steak-desktop.mp4](../videos/brasa-steak-desktop.mp4) | 1920 × 1080 | 30 fps | 3932 | 131.067 s | H264 | 21,81 MiB |
| [brasa-steak-mobile.mp4](../videos/brasa-steak-mobile.mp4) | 1170 × 2532 | 30 fps | 4412 | 147.067 s | H264 | 36,63 MiB |
| [brasa-steak-showcase-animated.mp4](../animations/brasa-steak-showcase-animated.mp4) | 2160 × 1120 | 30 fps | 2700 | 90.000 s | H264 | 11,46 MiB |
| [brasa-steak-showcase-animated-transparent.webm](../animations/brasa-steak-showcase-animated-transparent.webm) | 2160 × 1120 | 30 fps | 2700 | 90.000 s | VP9 com alpha decodificado | 17,83 MiB |

O FFprobe verificou todos os quadros e timestamps de apresentação. Todos os arquivos possuem somente uma faixa de vídeo. Os MP4 usam yuv420p. O WebM teve amostras de alpha 0 no fundo e 255 na área da tela. O FFmpeg decodificou os arquivos integralmente. Intervalos de preto detectados: 0.
O loop termina de volta à primeira composição. A diferença média entre primeiro e último quadros reduzidos foi de 0.56 em 255 níveis por canal após a codificação.

Amostras consecutivas de movimento decodificadas em cada ponto (quadros distintos por amostra): desktop/01-hero 25/25, desktop/02-hero-assembly 25/25, desktop/beverages 25/25, mobile/01-hero 25/25, mobile/02-hero-assembly 25/25, mobile/beverages 25/25. As pausas de leitura preservam o quadro de repouso, enquanto o Hero, a rolagem e as latas recebem novos quadros durante o movimento.

A revisão visual percorreu as imagens estáticas e amostras a cada dois segundos de todos os capítulos. Os dois vídeos principais também foram reproduzidos até o fim no Edge, em velocidade de verificação. As buscas em seis pontos de cada arquivo verificaram a reprodução no navegador.

Os SHA-256 de 109 arquivos foram comparados com o estado do projeto anterior à produção. Divergências: nenhuma.

A execução inicial encontrou restrição de rede no Google Maps. As capturas finais foram refeitas em contexto autorizado com o mapa real carregado. O encerramento desktop foi recapturado e incorporado ao vídeo. O vídeo mobile foi recapturado integralmente com viewport de 390 × 844 CSS px, escala 3× e suporte a toque.

O avanço de tempo no acompanhamento demonstra a mudança de status sem impor toda a espera de produção ao espectador. As ordens e endereços são de demonstração e ficam nos contextos isolados. As senhas são fictícias e aparecem somente mascaradas.

- [Inventário](system-inventory.md)
- [Matriz de cobertura e tempos](coverage-matrix.md)
- [Capítulos](video-chapters.md)
- [Manifesto técnico](capture-manifest.json)
- [Reprodução integral em navegador](browser-full-playback.json)
- [Checklist](checklist.md)
- [Reutilização e caminhos](../README.md)
