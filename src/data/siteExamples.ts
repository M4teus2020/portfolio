// Sites mostrados no /sites. Cliente só entra com autorização do dono.
// Exemplos são negócios fictícios feitos para mostrar o trabalho (sem cidade).
// Vazio: a seção "Feitos por mim" fica escondida.
export type Niche =
  | 'pizzaria'
  | 'confeitaria'
  | 'restaurante'
  | 'lancheria'
  | 'eletrica'
  | 'salao'
  | 'oficina'
  | 'servicos'
  | 'clinica'
  | 'agropecuaria'
  | 'pet'

export interface SiteExample {
  name: string
  city?: string
  niche?: Niche
  exemplo?: boolean
  // Uma frase do que o site faz pelo negócio (usada em /sites).
  pitch?: string
  // Fora da vitrine pública (reversível: tire o flag para voltar).
  hidden?: boolean
  url: string
  image?: string
  // Print da 1ª tela em largura de celular (412x915), usado na moldura de celular do /sites.
  imageMobile?: string
}

const todos: SiteExample[] = [
  {
    name: 'Forti Pizzaria',
    city: 'Sananduva e Lagoa Vermelha',
    niche: 'pizzaria',
    url: 'https://fortipizzaria.com.br/',
    image: '/exemplos/forti.webp',
    imageMobile: '/exemplos/forti-mobile.webp',
    pitch: 'O cliente escolhe a cidade, vê o cardápio e dali mesmo pede ou reserva mesa.',
  },
  {
    name: 'Nicake',
    city: 'Erechim',
    niche: 'confeitaria',
    url: 'https://nicake.com.br/',
    image: '/exemplos/nicake.webp',
    imageMobile: '/exemplos/nicake-mobile.webp',
    pitch: 'O cliente escolhe o doce e a data, e a encomenda sai escrita no WhatsApp da loja.',
  },
  {
    name: 'Cidade Alta Restaurante',
    city: 'Sananduva',
    niche: 'restaurante',
    url: 'https://cidadealtarestaurante.com.br/',
    image: '/exemplos/cidade-alta.webp',
    imageMobile: '/exemplos/cidade-alta-mobile.webp',
    pitch: 'O cliente toca no dia da semana, vê o que tem e pede a marmita pelo WhatsApp.',
  },
  {
    name: 'Illuminnar',
    city: 'Ibiaçá',
    niche: 'eletrica',
    url: 'https://illuminnar.com.br/',
    image: '/exemplos/illuminnar.webp',
    imageMobile: '/exemplos/illuminnar-mobile.webp',
    pitch: 'O cliente marca o que precisa e o pedido de orçamento sai pronto no WhatsApp.',
  },
  {
    name: 'Drive Obelisco',
    hidden: true, // Cliente real no ar; falta o Mateus decidir se entra (2026-12-23)
    city: 'Lagoa Vermelha',
    niche: 'lancheria',
    url: 'https://driveobelisco.com.br/',
    image: '/exemplos/drive-obelisco.webp',
    imageMobile: '/exemplos/drive-obelisco-mobile.webp',
    pitch: 'O cliente vê o cardápio com os preços e faz o pedido pelo WhatsApp.',
  },
  {
    name: 'Sacode Banho e Tosa',
    hidden: true, // 2026-12-23: vitrine só com clientes reais
    niche: 'pet',
    exemplo: true,
    url: 'https://sacode-exemplo.mateus-felini.workers.dev/',
    image: '/exemplos/sacode.webp',
    imageMobile: '/exemplos/sacode-mobile.webp',
    pitch: 'O dono escolhe porte, serviço e dia, e o banho do pet sai marcado no WhatsApp.',
  },
  {
    name: 'Tosta Lancheria',
    hidden: true, // 2026-12-23: vitrine só com clientes reais
    niche: 'lancheria',
    exemplo: true,
    url: 'https://tosta-exemplo.mateus-felini.workers.dev/',
    image: '/exemplos/tosta.webp',
    imageMobile: '/exemplos/tosta-mobile.webp',
    pitch: 'O cliente escolhe o lanche, o jeito e a hora, e o pedido sai escrito no WhatsApp.',
  },
  {
    name: 'Pietra Odontologia',
    hidden: true, // 2026-12-23: vitrine só com clientes reais
    niche: 'clinica',
    exemplo: true,
    url: 'https://pietra-exemplo.mateus-felini.workers.dev/',
    image: '/exemplos/pietra.webp',
    imageMobile: '/exemplos/pietra-mobile.webp',
    pitch: 'O paciente vê os próximos horários e marca a avaliação pelo WhatsApp em dois toques.',
  },
  {
    name: 'Alba Cabelo e Cor',
    hidden: true, // 2026-12-23: vitrine só com clientes reais
    niche: 'salao',
    exemplo: true,
    url: 'https://alba-exemplo.mateus-felini.workers.dev/',
    image: '/exemplos/alba.webp',
    imageMobile: '/exemplos/alba-mobile.webp',
    pitch: 'A cliente escolhe o serviço e o horário, e o agendamento sai pronto no WhatsApp.',
  },
  {
    name: 'Cerne Contabilidade',
    hidden: true, // 2026-12-23: vitrine só com clientes reais
    niche: 'servicos',
    exemplo: true,
    url: 'https://cerne-exemplo.mateus-felini.workers.dev/',
    image: '/exemplos/cerne.webp',
    imageMobile: '/exemplos/cerne-mobile.webp',
    pitch: 'O empresário vê os planos e fala direto com o contador pelo WhatsApp.',
  },
  {
    name: 'Lancheria Faísca',
    hidden: true, // Mateus 2026-11-09: fora da vitrine (catálogo novo)
    niche: 'lancheria',
    exemplo: true,
    url: 'https://faisca-exemplo.mateus-felini.workers.dev/',
    image: '/exemplos/faisca.webp',
    imageMobile: '/exemplos/faisca-mobile.webp',
    pitch: 'O cliente monta o pedido e ele chega pronto no WhatsApp.',
  },
  {
    name: 'Fio Reto Barbearia',
    hidden: true, // Mateus 2026-11-09: vitrine só com o catálogo novo
    niche: 'salao',
    exemplo: true,
    url: 'https://fio-reto-exemplo.mateus-felini.workers.dev/',
    image: '/exemplos/fio-reto.webp',
    imageMobile: '/exemplos/fio-reto-mobile.webp',
    pitch: 'O cliente escolhe serviço, dia e turno e a hora marcada chega no WhatsApp.',
  },
  {
    name: 'Torque Pneus & Mecânica',
    hidden: true, // 2026-12-23: vitrine só com clientes reais
    niche: 'oficina',
    exemplo: true,
    url: 'https://torque-exemplo.mateus-felini.workers.dev/',
    image: '/exemplos/torque.webp',
    imageMobile: '/exemplos/torque-mobile.webp',
    pitch: 'O cliente vê os serviços e pede orçamento direto no WhatsApp.',
  },
  {
    name: 'Prumo Contabilidade',
    hidden: true, // Mateus 2026-11-09: vitrine só com o catálogo novo
    niche: 'servicos',
    exemplo: true,
    url: 'https://prumo-exemplo.mateus-felini.workers.dev/',
    image: '/exemplos/prumo.webp',
    imageMobile: '/exemplos/prumo-mobile.webp',
    pitch: 'O cliente conta o caso dele e já sabe qual é o próximo passo.',
  },
  {
    name: 'Lume Odontologia',
    hidden: true, // Mateus 2026-11-09: fora da vitrine (catálogo novo)
    niche: 'clinica',
    exemplo: true,
    url: 'https://lume-exemplo.mateus-felini.workers.dev/',
    image: '/exemplos/lume.webp',
    imageMobile: '/exemplos/lume-mobile.webp',
    pitch: 'O paciente mostra onde incomoda e pede horário sem precisar ligar.',
  },
  {
    name: 'Agropecuária Paiol',
    hidden: true, // Mateus 2026-11-09: fora da vitrine (catálogo novo)
    niche: 'agropecuaria',
    exemplo: true,
    url: 'https://paiol-exemplo.mateus-felini.workers.dev/',
    image: '/exemplos/paiol.webp',
    imageMobile: '/exemplos/paiol-mobile.webp',
    pitch: 'O cliente marca o que cria ou planta e a lista de orçamento chega pronta.',
  },
]

export const siteExamples: SiteExample[] = todos.filter((e) => !e.hidden)
