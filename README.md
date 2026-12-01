# Cypher Sistemas

Site institucional estático, sem dependências de build.

## Executar localmente

Na raiz do projeto, inicie um servidor HTTP:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Abra `http://127.0.0.1:4173/` no navegador. Para conferir as transições no ambiente local com a preferência de movimento reduzido ativa, abra `http://127.0.0.1:4173/?movimento=previa`.

## Configuração

- O número e a mensagem do WhatsApp ficam em `src/config.js`. Informe o número oficial com código do país e DDD, apenas com dígitos. Os botões passam a abrir uma conversa em uma nova aba quando o número estiver definido.
- A URL do Instagram é opcional e também fica em `src/config.js`. O link aparece no rodapé somente quando a URL estiver preenchida.
- Os seis projetos e textos das seções estão centralizados em `src/config.js`.
- A logo oficial ainda não está no repositório. Os espaços identificados como “Logo Cypher” no cabeçalho e no rodapé devem ser substituídos pelo arquivo original quando ele estiver disponível.
- As prévias do portfólio são composições CSS demonstrativas, sem imagens ou links para sites publicados. Elas podem ser trocadas por imagens locais quando os projetos estiverem prontos.
