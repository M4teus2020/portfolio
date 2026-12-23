const pt = {
  meta: {
    homeTitle: 'Mateus Felini · AI Engineer (agentes, MCP, Laravel)',
    homeDescription:
      'AI Engineer e engenheiro de software. Agentes de IA e MCP em produção, sobre backend Laravel numa plataforma financeira com 200 mil registros por dia.',
    aboutTitle: 'Sobre · Mateus Felini',
    servicesTitle: 'Serviços · Mateus Felini',
    servicesDescription:
      'Sites para comércio local e sistemas sob medida (painéis, automações e integrações com WhatsApp, boleto e e-mail).',
    notFoundTitle: 'Página não encontrada · Mateus Felini',
  },
  nav: {
    home: 'Início',
    projects: 'Projetos',
    about: 'Sobre',
    services: 'Serviços',
    contact: 'Contato',
    switchLocale: 'Read in English',
    switchTheme: 'Alternar tema claro e escuro',
    menu: 'Abrir menu',
    close: 'Fechar menu',
    skip: 'Pular para o conteúdo',
  },
  common: {
    copyEmail: 'Copiar e-mail',
    copied: 'E-mail copiado',
  },
  home: {
    kicker: 'AI Engineer · agentes, MCP e Laravel',
    title: 'Coloco agentes de IA para trabalhar em produção.',
    lede: 'Construí sozinho um sistema multiagente com um servidor MCP por domínio, um modelo que revisa cada mensagem e confirmação humana antes de ação sensível. No trabalho, cuido do backend de uma plataforma financeira.',
    facts: ['Português nativo, inglês avançado'],
    labels: {
      stack: 'stack',
      delivered: 'entregas',
      work: 'método',
      timeline: 'trajetória',
      contact: 'contato',
      scroll: 'role',
    },
    ctaTalk: 'Falar comigo',
    ctaTimeline: 'Ver trajetória',
    proof: [
      { big: '1.100+', small: 'mensagens com mais de 200 contatos no meu sistema multiagente, com vendas fechadas' },
      { big: '200 mil+', small: 'registros por dia na plataforma financeira em que trabalho hoje' },
      { big: '3+ anos', small: 'em produção, desde abril de 2023' },
    ],
    projects: {
      title: 'Projetos',
      sub: 'Problema, decisão e resultado. Um de cada vez, bem contado.',
      read: 'Ler o case',
    },
    delivered: {
      title: 'O que já entreguei.',
      items: [
        {
          k: 'E-mail que vira demanda sozinho.',
          d: 'Liderei um módulo que lê e-mails pelo Microsoft Graph e cria demandas para a equipe, com kanban por cliente e um motor de regras visual em nodes (condições sobre o texto e os anexos).',
        },
        {
          k: 'Ligação direto do navegador.',
          d: 'Fiz a parte principal de um discador web integrado à API de telefonia: o atendente liga para o cliente sem sair do sistema.',
        },
        {
          k: 'Relatório que parou de travar.',
          d: 'Reescrevi consultas pesadas com CTE e eliminei N+1 com eager loading numa plataforma com mais de 200 mil registros por dia.',
        },
        {
          k: 'Falha crítica fechada antes de virar problema.',
          d: 'Encontrei e reportei uma brecha que permitia executar SQL a partir do front-end num sistema financeiro.',
        },
      ],
    },
    work: {
      title: 'Como eu trabalho.',
      items: [
        {
          k: 'Entendo o negócio antes do código.',
          d: 'Sistema financeiro não perdoa regra mal entendida. Pergunto até saber por que a regra existe.',
        },
        {
          k: 'Teste primeiro, agente depois.',
          d: 'Começo pelos testes sempre que dá: escrevo o teste, deixo o Claude Code propor a implementação e reviso. O teste é a especificação que o agente não consegue contornar.',
        },
        {
          k: 'Performance é parte da entrega.',
          d: 'Query lenta, N+1 e relatório que trava viram tarefa, não detalhe pra depois.',
        },
        {
          k: 'Segurança desde o primeiro SQL.',
          d: 'Comecei em PHP puro, escrevendo SQL à mão. Desconfiar de toda entrada virou hábito.',
        },
      ],
      close:
        'Uso Claude Code desde 2025 com agentes, skills e MCP, do planejamento à revisão. A arquitetura, a segurança e o que vai para produção são decisões minhas.',
    },
    timeline: {
      title: 'Trajetória.',
      items: [
        {
          years: '2024 até hoje',
          company: 'Soluct Soluções em Sistemas',
          text: 'Backend em PHP, Laravel e PostgreSQL numa plataforma financeira multi-tenant: filas, integrações e workflows visuais baseados em nodes. No frontend, Vue e TypeScript.',
        },
        {
          years: '2023 a 2024',
          company: 'HGV Sistemas',
          text: 'Primeiro emprego como dev: PHP, MySQL e SQL Server em sistemas para o setor financeiro. Fui promovido mais de uma vez e deixei ferramentas internas que aceleraram o time.',
        },
      ],
      more: 'A história inteira está em Sobre',
    },
    client: {
      title: 'Tem um projeto?',
      text: 'Também faço sites para comércio local e sistemas sob medida.',
      cta: 'Ver serviços',
    },
    contact: {
      title: 'Vamos conversar?',
      text: 'Respondo e-mail em até um dia útil.',
    },
  },
  about: {
    title: 'Comecei consertando computador e instalando internet.',
    intro:
      'Sou o Mateus, engenheiro de software. Coloco agentes de IA para trabalhar em produção, em cima de uma base sólida de backend. Desde 2023 trabalho em sistemas que mexem com dinheiro de alguém: cobrança, atendimento, auditoria. Erro ali tem custo, e isso obriga a fazer direito.',
    chapters: [
      {
        mark: 'Antes',
        title: 'Antes do código',
        text: 'Antes de programar, trabalhei numa loja de informática e fazia de tudo: manutenção de computador e celular, vendas, instalação de internet. Foi ali que aprendi como funciona um negócio pequeno por dentro, e é por isso que hoje também faço sites para o comércio local.',
      },
      {
        mark: '2023',
        title: 'HGV Sistemas',
        text: 'Meu primeiro emprego como dev. PHP sem framework, SQL escrito à mão, sistemas para o setor financeiro. Ali aprendi o peso de mexer com dado financeiro: encontrei e reportei uma falha de segurança crítica no sistema, e criei um gerador de código que acabou com o copia e cola no início de cada funcionalidade. Também ajudei a integrar os devs que chegaram depois de mim.',
      },
      {
        mark: '2024',
        title: 'Soluct',
        text: 'Fui para a Soluct por escolha: queria uma stack moderna. Sou responsável por backend numa plataforma financeira multi-tenant que processa mais de 200 mil registros por dia: Laravel e PostgreSQL, filas e mensageria, integrações com WhatsApp, telefonia, boletos e Microsoft Graph, e um motor de workflows visuais baseado em nodes.',
      },
      {
        mark: 'Hoje',
        title: 'Agentes em produção',
        text: 'Construí sozinho um sistema multiagente que opera um negócio de ponta a ponta. Ele encontra empresas, abre a conversa pelo WhatsApp, entende o que o cliente precisa, gera e publica um site de demonstração sob medida e conduz a negociação até o fechamento. São agentes com papéis separados, um servidor MCP por domínio, um modelo que revisa cada mensagem antes do envio e confirmação humana antes de qualquer ação sensível. Já passou de 1.100 mensagens com mais de 200 contatos, com vendas fechadas, e roda sozinho todo dia.',
      },
    ],
    bringTitle: 'Como eu trabalho',
    bring: [
      'Entendo regra de negócio e faço a pergunta que falta.',
      'Cuido de performance e segurança sem precisar de ticket pra isso.',
      'Escrevo código pensando em quem vem depois.',
      'Uso IA com critério: rápido sem ser descuidado.',
    ],
    toolsTitle: 'Ferramentas',
    tools: [
      {
        h: 'Uso todo dia',
        items:
          'PHP, Laravel, Vue 3, TypeScript, PostgreSQL, MySQL, Redis, Docker, Git, GitHub Actions, Linux',
      },
      { h: 'Testes', items: 'PHPUnit, Pest, Vitest' },
      { h: 'IA', items: 'Agentes, MCP, Claude Code, LLM via API, orquestração multiagente, RAG com pgvector, avaliação de LLMs, LLM como juiz, human-in-the-loop, prompt e context engineering, Python, GitHub Copilot, Ollama' },
      { h: 'Arquitetura', items: 'Multi-tenant, Clean Architecture, SOLID, DDD' },
    ],
    eduTitle: 'Formação',
    edu: 'Análise e Desenvolvimento de Sistemas, Universidade de Passo Fundo (trancado)',
    ctaTalk: 'Falar comigo',
  },
  services: {
    kicker: 'Serviços',
    title: 'Do site da sua loja ao sistema da sua empresa.',
    lede: 'Trabalho direto com você, da primeira conversa até tudo funcionando. Escolha por onde começar:',
    pinLabel: 'Seu negócio aqui',
    whatsapp: 'Chamar no WhatsApp',
    whatsappFallback: 'Mandar um e-mail',
    offers: [
      {
        id: 'sites',
        k: 'Sites para comércio local.',
        d: 'Seu negócio aparecendo no Google, com a cara dele.',
        cta: 'Ver sites',
      },
      {
        id: 'sistemas',
        k: 'Sistemas sob medida.',
        d: 'O sistema que a sua equipe precisa, sem planilha e sem retrabalho.',
        cta: 'Ver sistemas',
      },
    ],
    sites: {
      kicker: 'Sites para comércio local',
      title: 'Seu negócio aparecendo no Google, com a cara dele.',
      lede: 'Faço o site do seu restaurante ou loja, coloco no ar e cuido dele todo mês. Você continua atendendo pelo WhatsApp, só que agora mais gente te acha.',
      ledeFromClient:
        'Viu o site de onde você veio? Fui eu que fiz. Faço o do seu restaurante ou loja, coloco no ar e cuido dele todo mês.',
      identity: 'Sou o Mateus, desenvolvedor há mais de três anos. Você fala direto comigo.',
      whatsappMessage: 'Oi Mateus, vi o site e quero saber como funciona.',
      whyTitle: 'Por que ter site',
      why: [
        {
          k: 'Fica mais fácil te achar no Google.',
          d: 'Quem procura "pizzaria perto de mim" encontra quem tem endereço, horário e cardápio na internet.',
        },
        {
          k: 'Cardápio, horário e endereço num lugar só.',
          d: 'Sem depender do cliente rolar o Instagram.',
        },
        {
          k: 'O pedido continua chegando no WhatsApp.',
          d: 'O site leva o cliente até você, não muda seu jeito de atender.',
        },
      ],
      howTitle: 'Como funciona',
      how: [
        { k: 'A gente conversa.', d: 'Você me conta do negócio, eu pergunto o que importa.' },
        {
          k: 'Monto uma prévia.',
          d: 'Com seu logo, suas fotos e seu jeito. Você vê antes de decidir.',
        },
        { k: 'O site entra no ar.', d: 'Com endereço próprio (seunegocio.com.br) e mapa.' },
        {
          k: 'Eu cuido todo mês.',
          d: 'Mudou horário, prato ou promoção? Me manda que eu atualizo.',
        },
      ],
      examplesTitle: 'Feitos por mim.',
      examplesNote:
        'Negócios de exemplo, inventados para mostrar o que um site pode fazer pelo seu. Abra e mexa: tudo funciona.',
      examplePrefix: 'Exemplo de',
      niches: {
        pizzaria: 'Pizzaria',
        confeitaria: 'Confeitaria',
        restaurante: 'Restaurante',
        lancheria: 'Lancheria',
        eletrica: 'Elétrica',
        salao: 'Barbearia',
        oficina: 'Oficina e loja',
        servicos: 'Escritório',
        clinica: 'Clínica odontológica',
        agropecuaria: 'Agropecuária',
        pet: 'Pet shop',
      },
      priceTitle: 'Preço',
      price: 'Um valor para criar e um plano mensal para manter. Eu te passo os dois na conversa.',
    },
    systems: {
      kicker: 'Sistemas sob medida',
      title: 'Quando a planilha não dá mais conta.',
      lede: 'Ou quando a equipe perde horas passando informação de um lugar pro outro. Faço o sistema que tira esse trabalho do caminho.',
      whatsappMessage: 'Oi Mateus, vi seu site e quero conversar sobre um sistema.',
      whatTitle: 'O que eu faço',
      what: [
        {
          k: 'Painéis de gestão.',
          d: 'Vendas, cobranças e atendimentos num lugar só, atualizados sozinhos.',
        },
        {
          k: 'Automações.',
          d: 'A tarefa repetitiva que alguém faz todo dia vira rotina automática: relatório, lembrete, distribuição de trabalho.',
        },
        {
          k: 'Integrações.',
          d: 'Seu sistema conversando com WhatsApp, boleto, e-mail e o que mais a empresa já usa.',
        },
        {
          k: 'Portais internos.',
          d: 'Cadastro, aprovação e acompanhamento num sistema feito pro jeito da sua equipe trabalhar.',
        },
      ],
      trustTitle: 'Por que confiar',
      trust:
        'Há mais de três anos construo sistemas pro setor financeiro, onde erro custa dinheiro. Hoje trabalho numa plataforma que processa mais de 200 mil registros por dia, com integrações de WhatsApp, telefonia, e-mail e boleto. Já fiz, por exemplo, um sistema que transforma e-mails em demandas para a equipe com regras automáticas, e um discador que liga para o cliente direto do navegador.',
      howTitle: 'Como funciona',
      how: [
        { k: 'A gente conversa.', d: 'Entendo o problema e como o trabalho é feito hoje.' },
        { k: 'Proposta por escrito.', d: 'O que vai ser feito, em quanto tempo e quanto custa.' },
        { k: 'Entrega em partes.', d: 'Você começa a usar cedo e me diz o que ajustar.' },
        { k: 'Sigo junto.', d: 'Depois de pronto, cuido de ajustes e melhorias.' },
      ],
      tech: 'Feito em Laravel e Vue: tecnologia madura, fácil de manter e de achar outro dev se um dia precisar.',
      priceTitle: 'Preço',
      price: 'Cada sistema é um projeto: o valor sai da conversa, com proposta por escrito.',
    },
    faqTitle: 'Perguntas rápidas',
    faq: [
      {
        q: 'Preciso entender de internet?',
        a: 'Não. Você me conta o que precisa, eu cuido da parte técnica.',
      },
      {
        q: 'Atende empresa de qualquer lugar?',
        a: 'Sim. Tudo pode ser feito a distância, por WhatsApp e chamada de vídeo.',
      },
      {
        q: 'Quanto tempo leva?',
        a: 'Site: poucos dias depois da conversa. Sistema: depende do tamanho, e o prazo vai na proposta.',
      },
      {
        q: 'Dá pra começar pequeno?',
        a: 'Sim. Começo pelo problema que mais pesa hoje e o resto cresce depois.',
      },
      {
        q: 'E se eu quiser mudar algo depois?',
        a: 'Me chama no WhatsApp. No site, faz parte da mensalidade; no sistema, combinamos na proposta.',
      },
      { q: 'O site é meu?', a: 'O endereço (seunegocio.com.br) fica no seu nome.' },
    ],
    closeTitle: 'Bora conversar sobre o seu projeto?',
    closeMessage: 'Oi Mateus, vi seu site e quero conversar sobre um projeto.',
    closeLine: 'Respondo pelo WhatsApp, esteja seu negócio onde estiver.',
  },
  caseStudy: {
    back: 'Voltar para o início',
    next: 'Próximo case',
    live: 'Ver no ar',
    code: 'Código',
    year: 'Ano',
    role: 'Meu papel',
    stack: 'Stack',
    reading: 'Leitura',
    minutes: 'min',
    sections: {
      problem: 'Problema',
      role: 'Meu papel',
      decisions: 'Decisões',
      result: 'Resultado',
      next: 'Próximo passo',
    },
    chose: 'Escolhi',
    discarded: 'Descartei',
    why: 'Por quê',
  },
  notFound: {
    title: 'Essa página não existe.',
    text: 'O endereço pode ter mudado. Volte pro início e siga por lá.',
    cta: 'Ir para o início',
  },
  footer: {
    line: 'AI Engineer. Agentes de IA sobre backend Laravel.',
  },
}

export type Messages = typeof pt
export default pt
