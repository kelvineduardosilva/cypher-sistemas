import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { config } from './config.mjs'

const root = config.output
const get = async device => JSON.parse(await readFile(join(root, '.work', `inspect-${device}.json`), 'utf8'))
const [desktop, mobile] = await Promise.all([get('desktop'), get('mobile')])
const chapters = [
  ['Hero cinematográfico', 'Abrir a raiz e rolar a Hero; esperar a entrada e comparar os pontos de montagem.', 'Vitrine'],
  ['Categorias e campanhas gastronômicas', 'Rolar até o bloco, pela ordem da página; aguardar as revelações e a flutuação.', 'Vitrine'],
  ['Cardápio digital, filtros e busca', 'Acessar Cardápio/Fazer pedido; trocar categorias; usar busca, filtro e ordenação.', 'Descoberta'],
  ['Personalização de hambúrguer, pizza e combo', 'Abrir os produtos reais; alterar escolhas, quantidade e observações; adicionar ao carrinho.', 'Venda'],
  ['Carrinho, edição, valores e cupom', 'Abrir o carrinho preenchido; editar item, ajustar quantidade e aplicar BRASA10.', 'Venda'],
  ['Autenticação e cadastro durante a compra', 'Finalizar carrinho como visitante; abrir cadastro, usar dados fictícios e prosseguir.', 'Conversão'],
  ['Recebimento, pagamentos e revisão', 'Avançar no checkout e alternar retirada/entrega, Pix/cartão/dinheiro. Revisar o total.', 'Conversão'],
  ['Confirmação e acompanhamento', 'Confirmar pedido demonstrativo e abrir acompanhamento pelo botão existente.', 'Pós-venda'],
  ['Perfil, favoritos e endereços', 'Abrir a navegação da conta, editar dados e salvar um endereço fictício.', 'Relacionamento'],
  ['Histórico, recompra e endereço salvo', 'Abrir histórico, acessar detalhes, repetir pedido, selecionar endereço e favoritar.', 'Retenção'],
  ['Logout, recuperação e retorno à conta', 'Sair pela conta, redefinir senha localmente, entrar novamente e conferir o histórico.', 'Retenção'],
  ['Institucional, localização e encerramento', 'Retornar à página, rolar até o mapa e rodapé. Abrir termos e privacidade.', 'Confiança'],
]
const normalize = hash => hash.replace(/BS-[A-Z0-9]+/g, '<id>')
const ordered = [...new Set([...desktop.scenes, ...mobile.scenes].map(({ key }) => key))]
const states = ordered.map(key => {
  const d = desktop.scenes.find(item => item.key === key)
  const m = mobile.scenes.find(item => item.key === key)
  const state = d ?? m
  return { key, title: state.title, chapter: state.chapter, hash: normalize(state.hash), desktop: !!d, mobile: !!m, screenshot: true, video: !['privacy', 'terms'].includes(key) }
})
const routes = [...new Set([...desktop.scenes, ...mobile.scenes].map(({ hash }) => normalize(hash)))].sort()
const report = join(root, 'reports')
await mkdir(report, { recursive: true })
await writeFile(join(report, 'inventory.json'), JSON.stringify({ routes, groups: chapters.length, states, chapters }, null, 2))
await writeFile(join(report, 'system-inventory.md'), [
  '# Inventário de apresentação — Brasa Steak',
  '',
  `Inspeção prévia por interação real no Microsoft Edge Chromium, com a compilação de produção. ${chapters.length} grupos comerciais e funcionais, ${states.length} estados distintos e ${routes.length} fragmentos explorados.`,
  'Os estados sem URL própria são vinculados ao fragmento que estava ativo durante a inspeção.',
  '',
  '## Acesso e prioridade comercial',
  '',
  '| Grupo | Interação e pré-requisito | Uso comercial |',
  '| --- | --- | --- |',
  ...chapters.map(([name, action, purpose]) => `| ${name} | ${action} | ${purpose} |`),
  '',
  '## Estados observados',
  '',
  '| Estado | Grupo | Fragmento observado | Desktop | Mobile | Captura | Vídeo |',
  '| --- | --- | --- | --- | --- | --- | --- |',
  ...states.map(state => `| ${state.title} | ${state.chapter} | \`${state.hash}\` | ${state.desktop ? 'Inspecionado' : 'N/A'} | ${state.mobile ? 'Inspecionado' : 'N/A'} | Prevista | ${state.video ? 'Previsto' : 'Captura estática'} |`),
  '',
  'A aplicação usa dialogs responsivos e drawer de carrinho. A FAQ não existe na implementação inspecionada.',
  'O iframe do Google Maps estava presente na inspeção inicial. A rede daquele contexto isolado impediu o carregamento externo.',
].join('\n') + '\n')
console.log(`Inventário: ${states.length} estados, ${routes.length} fragmentos.`)
