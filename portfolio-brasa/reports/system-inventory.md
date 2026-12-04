# Inventário de apresentação — Brasa Steak

Inspeção prévia por interação real no Microsoft Edge Chromium, com a compilação de produção. 12 grupos comerciais e funcionais, 70 estados distintos e 15 fragmentos explorados.
Os estados sem URL própria são vinculados ao fragmento que estava ativo durante a inspeção.

## Acesso e prioridade comercial

| Grupo | Interação e pré-requisito | Uso comercial |
| --- | --- | --- |
| Hero cinematográfico | Abrir a raiz e rolar a Hero; esperar a entrada e comparar os pontos de montagem. | Vitrine |
| Categorias e campanhas gastronômicas | Rolar até o bloco, pela ordem da página; aguardar as revelações e a flutuação. | Vitrine |
| Cardápio digital, filtros e busca | Acessar Cardápio/Fazer pedido; trocar categorias; usar busca, filtro e ordenação. | Descoberta |
| Personalização de hambúrguer, pizza e combo | Abrir os produtos reais; alterar escolhas, quantidade e observações; adicionar ao carrinho. | Venda |
| Carrinho, edição, valores e cupom | Abrir o carrinho preenchido; editar item, ajustar quantidade e aplicar BRASA10. | Venda |
| Autenticação e cadastro durante a compra | Finalizar carrinho como visitante; abrir cadastro, usar dados fictícios e prosseguir. | Conversão |
| Recebimento, pagamentos e revisão | Avançar no checkout e alternar retirada/entrega, Pix/cartão/dinheiro. Revisar o total. | Conversão |
| Confirmação e acompanhamento | Confirmar pedido demonstrativo e abrir acompanhamento pelo botão existente. | Pós-venda |
| Perfil, favoritos e endereços | Abrir a navegação da conta, editar dados e salvar um endereço fictício. | Relacionamento |
| Histórico, recompra e endereço salvo | Abrir histórico, acessar detalhes, repetir pedido, selecionar endereço e favoritar. | Retenção |
| Logout, recuperação e retorno à conta | Sair pela conta, redefinir senha localmente, entrar novamente e conferir o histórico. | Retenção |
| Institucional, localização e encerramento | Retornar à página, rolar até o mapa e rodapé. Abrir termos e privacidade. | Confiança |

## Estados observados

| Estado | Grupo | Fragmento observado | Desktop | Mobile | Captura | Vídeo |
| --- | --- | --- | --- | --- | --- | --- |
| Hero e flutuação dos ingredientes | Hero cinematográfico | `#inicio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Montagem do Brasa Signature | Hero cinematográfico | `#inicio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Hambúrguer montado | Hero cinematográfico | `#inicio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Deslocamento lateral e história no desktop | Hero cinematográfico | `#inicio` | Inspecionado | N/A | Prevista | Previsto |
| Continuidade cinematográfica | Hero cinematográfico | `#inicio` | Inspecionado | N/A | Prevista | Previsto |
| Categorias gastronômicas | Categorias e campanhas gastronômicas | `#inicio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Os mais pedidos | Categorias e campanhas gastronômicas | `#inicio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Campanha de hambúrgueres | Categorias e campanhas gastronômicas | `#inicio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Campanha de pizzas | Categorias e campanhas gastronômicas | `#inicio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Bebidas e latas flutuantes | Categorias e campanhas gastronômicas | `#inicio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Campanha de porções | Categorias e campanhas gastronômicas | `#inicio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Campanha de combos | Categorias e campanhas gastronômicas | `#inicio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Campanha de sobremesas | Categorias e campanhas gastronômicas | `#inicio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Cardápio e navegação entre categorias | Cardápio digital, filtros e busca | `#cardapio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Cardápio na categoria Bebidas | Cardápio digital, filtros e busca | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Cardápio na categoria Sobremesas | Cardápio digital, filtros e busca | `#cardapio/desserts` | Inspecionado | Inspecionado | Prevista | Previsto |
| Busca por Pepperoni | Cardápio digital, filtros e busca | `#cardapio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Ofertas filtradas e ordenadas por preço | Cardápio digital, filtros e busca | `#cardapio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Detalhes, ingredientes e preço inicial do Brasa Signature | Personalização de hambúrguer, pizza e combo | `#cardapio/burgers` | Inspecionado | Inspecionado | Prevista | Previsto |
| Bacon extra e retirada de tomate | Personalização de hambúrguer, pizza e combo | `#cardapio/burgers` | Inspecionado | Inspecionado | Prevista | Previsto |
| Observação, quantidade e preço atualizado | Personalização de hambúrguer, pizza e combo | `#cardapio/burgers` | Inspecionado | Inspecionado | Prevista | Previsto |
| Pizza média meio a meio, borda de Catupiry e adicional | Personalização de hambúrguer, pizza e combo | `#cardapio/pizzas` | Inspecionado | Inspecionado | Prevista | Previsto |
| Personalização do Combo Brasa Individual | Personalização de hambúrguer, pizza e combo | `#cardapio/combos` | Inspecionado | Inspecionado | Prevista | Previsto |
| Carrinho preenchido com quatro produtos | Carrinho, edição, valores e cupom | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Edição de personalização de um item existente | Carrinho, edição, valores e cupom | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Cupom aplicado, subtotal, taxa, desconto e total | Carrinho, edição, valores e cupom | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Solicitação de conta durante a finalização | Autenticação e cadastro durante a compra | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Cadastro demonstrativo | Autenticação e cadastro durante a compra | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Retomada do checkout e preenchimento a partir do perfil | Autenticação e cadastro durante a compra | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Opção de retirada com taxa zerada | Recebimento, pagamentos e revisão | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Endereço fictício e modalidade de entrega | Recebimento, pagamentos e revisão | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Pix demonstrativo | Recebimento, pagamentos e revisão | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Cartão de teste selecionado | Recebimento, pagamentos e revisão | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Dinheiro na entrega e troco simulado | Recebimento, pagamentos e revisão | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Revisão dos itens e personalizações preservados | Recebimento, pagamentos e revisão | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Revisão financeira e de entrega | Recebimento, pagamentos e revisão | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Confirmação, número e resumo do pedido | Confirmação e acompanhamento | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Acompanhamento do pedido | Confirmação e acompanhamento | `#conta/pedidos/<id>/acompanhar` | Inspecionado | Inspecionado | Prevista | Previsto |
| Progresso demonstrativo em preparo | Confirmação e acompanhamento | `#conta/pedidos/<id>/acompanhar` | Inspecionado | Inspecionado | Prevista | Previsto |
| Perfil e indicadores calculados a partir do pedido | Perfil, favoritos e endereços | `#conta` | Inspecionado | Inspecionado | Prevista | Previsto |
| Edição de nome, e-mail e telefone | Perfil, favoritos e endereços | `#conta/dados` | Inspecionado | Inspecionado | Prevista | Previsto |
| Confirmação de dados atualizados | Perfil, favoritos e endereços | `#conta/dados` | Inspecionado | Inspecionado | Prevista | Previsto |
| Cadastro de endereço fictício | Perfil, favoritos e endereços | `#conta/enderecos` | Inspecionado | Inspecionado | Prevista | Previsto |
| Endereço salvo e definido como principal | Perfil, favoritos e endereços | `#conta/enderecos` | Inspecionado | Inspecionado | Prevista | Previsto |
| Configurações de conta e sessão local | Perfil, favoritos e endereços | `#conta/seguranca` | Inspecionado | Inspecionado | Prevista | Previsto |
| Alteração de senha demonstrativa | Perfil, favoritos e endereços | `#conta/seguranca` | Inspecionado | Inspecionado | Prevista | Previsto |
| Senha demonstrativa atualizada | Perfil, favoritos e endereços | `#conta/seguranca` | Inspecionado | Inspecionado | Prevista | Previsto |
| Histórico com pedido vinculado à conta | Histórico, recompra e endereço salvo | `#conta/pedidos` | Inspecionado | Inspecionado | Prevista | Previsto |
| Detalhes, pagamento e personalizações do pedido | Histórico, recompra e endereço salvo | `#conta/pedidos/<id>` | Inspecionado | Inspecionado | Prevista | Previsto |
| Seleção do endereço principal no checkout | Histórico, recompra e endereço salvo | `#cardapio/drinks` | Inspecionado | Inspecionado | Prevista | Previsto |
| Filtro de favoritos no cardápio | Histórico, recompra e endereço salvo | `#cardapio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Usuário autenticado na navbar | Histórico, recompra e endereço salvo | `#cardapio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Produto favoritado na área do cliente | Histórico, recompra e endereço salvo | `#conta/favoritos` | Inspecionado | Inspecionado | Prevista | Previsto |
| Sessão encerrada | Logout, recuperação e retorno à conta | `#cardapio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Interface de login demonstrativo | Logout, recuperação e retorno à conta | `#conta` | Inspecionado | Inspecionado | Prevista | Previsto |
| Recuperação local sem envio de e-mail | Logout, recuperação e retorno à conta | `#conta` | Inspecionado | Inspecionado | Prevista | Previsto |
| Redefinição local da senha fictícia | Logout, recuperação e retorno à conta | `#conta` | Inspecionado | Inspecionado | Prevista | Previsto |
| Novo login com senha mascarada | Logout, recuperação e retorno à conta | `#conta` | Inspecionado | Inspecionado | Prevista | Previsto |
| Mesmo pedido recuperado após novo login | Logout, recuperação e retorno à conta | `#conta/pedidos` | Inspecionado | Inspecionado | Prevista | Previsto |
| Mesmo endereço após novo login | Logout, recuperação e retorno à conta | `#conta/enderecos` | Inspecionado | Inspecionado | Prevista | Previsto |
| Acesso de um clique à conta demonstrativa | Logout, recuperação e retorno à conta | `#conta` | Inspecionado | Inspecionado | Prevista | Previsto |
| Instruções de compra | Institucional, localização e encerramento | `#cardapio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Sobre e interior do estabelecimento | Institucional, localização e encerramento | `#cardapio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Localização e mapa incorporado | Institucional, localização e encerramento | `#cardapio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Horários e rodapé | Institucional, localização e encerramento | `#cardapio` | Inspecionado | Inspecionado | Prevista | Previsto |
| Política de privacidade e dados da demonstração | Institucional, localização e encerramento | `#cardapio` | Inspecionado | Inspecionado | Prevista | Captura estática |
| Termos de uso da demonstração | Institucional, localização e encerramento | `#cardapio` | Inspecionado | Inspecionado | Prevista | Captura estática |
| Menu mobile aberto | Cardápio digital, filtros e busca | `#inicio` | N/A | Inspecionado | Prevista | Previsto |
| Cadastro preenchido com senha mascarada | Autenticação e cadastro durante a compra | `#cardapio/drinks` | N/A | Inspecionado | Prevista | Previsto |
| Menu da área do cliente | Perfil, favoritos e endereços | `#conta` | N/A | Inspecionado | Prevista | Previsto |

A aplicação usa dialogs responsivos e drawer de carrinho. A FAQ não existe na implementação inspecionada.
O iframe do Google Maps estava presente na inspeção inicial. A rede daquele contexto isolado impediu o carregamento externo.
