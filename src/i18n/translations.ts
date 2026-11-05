// Central copy dictionary for the site. Add a new language by adding a key
// here and to LANGS in src/i18n/langs.ts.

export const translations = {
  en: {
    htmlLang: 'en',
    locale: 'en-US',
    meta: {
      title: 'Quantum Computing and Sustainability: Hackathon and Workshop — Quantum Computing Applications for Food Security and Environmental Protection',
      description:
        'Nov 30–Dec 2, 2026 at CBPF, Rio de Janeiro. A regional hackathon exploring quantum computing for food security and environmental protection, part of the Open Quantum Institute global initiative.',
    },
    nav: {
      purpose: 'Purpose',
      programme: 'Programme',
      partners: 'Partners',
      join: 'Join the event',
    },
    hero: {
      eyebrow: 'International Science & Technology',
      titleBefore: 'Quantum Computing for ',
      titleAccent: 'Food Security',
      titleAfter: ' & Environmental Protection',
      subtitle:
        'A regional hackathon bringing together experts and innovators to explore how quantum computing can solve critical real-world challenges — part of a global initiative led by the Open Quantum Institute (OQI).',
      dates: 'Nov 30 – Dec 2, 2026',
      location: 'CBPF, Rio de Janeiro, Brazil',
      ctaPrimary: 'Join the event',
      ctaSecondary: 'See the programme',
    },
    purpose: {
      eyebrow: 'Purpose',
      title: 'Real-world quantum, real-world impact',
      textBefore: 'The event aims to strengthen capacities and foster collaboration around strategic initiatives at the intersection of ',
      textStrong: 'quantum computing and real-world applications',
      textAfter:
        '. It brings together experts from diverse backgrounds to advance concrete actions addressing challenges in food security and environmental protection.',
      stats: {
        countdownLabel: 'Countdown to kickoff',
        days: 'Days',
        hours: 'Hours',
        min: 'Min',
        sec: 'Sec',
        hostedLabel: 'Hosted at',
        hostedValue: 'CBPF / Rio · BR',
        programmeLabel: 'Programme',
        programmeValue: '3 days / Nov 30 → Dec 02',
      },
    },
    programme: {
      eyebrow: 'Programme',
      title: 'Three days, one mission',
      subtitle:
        'The hackathon runs alongside a workshop and preparatory school, from mid-November through the closing ceremony on December 2nd.',
      note: 'Times marked TBA are still being finalized and will be confirmed closer to the event.',
      days: [
        {
          id: 'nov30',
          tabLabel: 'Nov 30 — Kickoff',
          date: '2026-11-30',
          dayLabel: 'Kickoff',
          items: [
            { time: '09:00–09:30', title: 'Welcome coffee', tag: 'SOCIAL' },
            { time: '09:30-10:00', title: 'Hackathon Welcome', tag: 'TALK' },
            { time: '10:00-18:00', title: 'Start of the hackathon — participants begin working in teams', tag: 'HACKATHON' },
          ],
        },
        {
          id: 'dec01',
          tabLabel: 'Dec 01 — Build',
          date: '2026-12-01',
          dayLabel: 'Build',
          items: [
            { time: '09:00–09:30', title: 'Welcome coffee', tag: 'SOCIAL' },
            { time: '09:30–10:15', title: 'Panel on Brazil’s quantum ecosystem. Confirmed: Carla Osthoff (LNCC), Daniel de Haro Moraes (Venturus) and Pierre Duquesne as Chair (Resonance).', tag: 'WORKSHOP' },
            { time: '10:15–11:30', title: 'Workshop participants visit the hackathon teams', tag: 'HACKATHON + WORKSHOP' },
            { time: '11:30–12:00', title: 'Additional flash talks or keynote, to be confirmed', tag: 'WORKSHOP' },
            { time: '12:00–13:00', title: 'Lunch', tag: 'SOCIAL' },
            { time: '13:15–13:30', title: 'Introduction to the afternoon programme', tag: 'WORKSHOP' },
            { time: '13:30–14:15', title: 'Flash talks on quantum computing use cases and applications', tag: 'WORKSHOP' },
            { time: '14:15–15:00', title: 'Food security panel. Confirmed: Jay Amstal (UNEP) and Flavia Galvão Candido (Embrapa). Awaiting confirmation: UNIRIO and UERJ.', tag: 'WORKSHOP' },
            { time: '15:00–15:30', title: 'Coffee break', tag: 'SOCIAL' },
            { time: '15:30–16:30', title: 'Small-group brainstorming on potential applications, followed by reports from the groups', tag: 'WORKSHOP' },
            { time: '16:30–17:30', title: 'Hackathon participants visit the workshop groups', tag: 'HACKATHON' },
          ],
        },
        {
          id: 'dec02',
          tabLabel: 'Dec 02 — Pitch',
          date: '2026-12-02',
          dayLabel: 'Pitch',
          items: [
            { time: '09:00–09:30', title: 'Welcome coffee', tag: 'SOCIAL' },
            { time: '09:30–09:45', title: 'Welcome and introduction', tag: 'WORKSHOP' },
            { time: '09:45–10:30', title: 'Flash talks on quantum computing use cases and applications', tag: 'WORKSHOP' },
            { time: '10:30–11:15', title: 'Environmental protection panel. Confirmed: Wallace Rafael Rocha (IBAMA), Ellen Acioli (IDB ACU) and Luciana Vanni Gatti.', tag: 'WORKSHOP' },
            { time: '11:15–12:15', title: 'Small-group brainstorming, followed by reports from the groups', tag: 'WORKSHOP' },
            { time: '12:15–13:15', title: 'Lunch', tag: 'SOCIAL' },
            { time: '13:15–14:00', title: 'Joint closing ceremony for Hackathon and Workshop — Opening remarks. Confirmed: CBPF Deputy Director.', tag: 'CEREMONY' },
            { time: '14:00–15:00', title: 'Panel on technology’s societal and environmental impacts. Confirmed: Catherine Lefebvre (OQI).', tag: 'HACKATHON + WORKSHOP' },
            { time: '15:00–16:00', title: 'Hackathon team pitches', tag: 'HACKATHON + WORKSHOP' },
            { time: '16:00–16:30', title: 'Coffee break and jury deliberation', tag: 'HACKATHON + WORKSHOP' },
            { time: '16:30–16:45', title: 'Presentation of workshop results', tag: 'HACKATHON + WORKSHOP' },
            { time: '16:45–17:00', title: 'Hackathon awards ceremony', tag: 'HACKATHON + WORKSHOP' },
            { time: '17:00–18:30', title: 'Cocktail reception', tag: 'SOCIAL' },
          ],
        },
      ],
    },
    participate: {
      eyebrow: 'Participation',
      title: 'Join us in Rio de Janeiro',
      text: 'Take part in the Quantum Computing Applications for Food Security and Environmental Protection Regional Event, hosted at CBPF.',
      ctaDisabled: 'Applications opening soon',
      subscribe: 'Subscribe here',
      location: 'CBPF, Rio de Janeiro, Brazil',
      locationFull: 'Centro Brasileiro de Pesquisas Físicas (CBPF) — Rua Dr. Xavier Sigaud, 150, Urca, Rio de Janeiro, RJ, Brazil',
    },
    partners: {
      eyebrow: 'Partners',
      title: 'Made possible together',
      intro:
        'This regional event is made possible through the collaboration of the Centro Brasileiro de Pesquisas Físicas (CBPF), Open Quantum Institute (OQI), ICTP-SAIFR, Venturus Centro de Inovação Tecnológica and the Inter-American Development Bank (IDB), along with key partners supporting quantum development.',
      items: [
        { id: 'cbpf', tag: 'HOST', name: 'CBPF', subtitle: 'Centro Brasileiro de Pesquisas Físicas', logo: '/logos/cbpf.png' },
        { id: 'oqi', tag: 'LEAD', name: 'OQI', subtitle: 'Open Quantum Institute', logo: '/logos/oqi.png' },
        { id: 'ictp', tag: 'PARTNER', name: 'ICTP-SAIFR', subtitle: 'International Centre for Theoretical Physics', logo: '/logos/ictp-saifr.png' },
        { id: 'venturus', tag: 'PARTNER', name: 'Venturus', subtitle: 'Centro de Inovação Tecnológica', logo: '/logos/venturus.png' },
        // { id: 'idb', tag: 'PARTNER', name: 'IDB', subtitle: 'Inter-American Development Bank', logo: '/logos/idb.png' },
      ],
    },
    footer: {
      tagline: 'Quantum Computing Applications for Food Security and Environmental Protection — CBPF, Rio de Janeiro',
      credit: 'Hosted by CBPF · An Open Quantum Institute regional initiative · Organized with Venturus',
    },
  },
  pt: {
    htmlLang: 'pt-BR',
    locale: 'pt-BR',
    meta: {
      title: 'Quantum Computing and Sustainability: Hackathon and Workshop — Computação Quântica Aplicada à Segurança Alimentar e Proteção Ambiental',
      description:
        '30 de novembro a 2 de dezembro de 2026, no CBPF, Rio de Janeiro. Um hackathon regional que explora computação quântica para segurança alimentar e proteção ambiental, parte da iniciativa global do Open Quantum Institute.',
    },
    nav: {
      purpose: 'Propósito',
      programme: 'Programação',
      partners: 'Parceiros',
      join: 'Participe do evento',
    },
    hero: {
      eyebrow: 'Ciência e Tecnologia Internacional',
      titleBefore: 'Computação Quântica para ',
      titleAccent: 'Segurança Alimentar',
      titleAfter: ' e Proteção Ambiental',
      subtitle:
        'Um hackathon regional que reúne especialistas e inovadores para explorar como a computação quântica pode resolver desafios reais críticos — parte de uma iniciativa global liderada pelo Open Quantum Institute (OQI).',
      dates: '30 nov – 02 dez, 2026',
      location: 'CBPF, Rio de Janeiro, Brasil',
      ctaPrimary: 'Participe do evento',
      ctaSecondary: 'Ver a programação',
    },
    purpose: {
      eyebrow: 'Propósito',
      title: 'Quântica no mundo real, impacto no mundo real',
      textBefore: 'O evento tem como objetivo fortalecer capacidades e fomentar a colaboração em torno de iniciativas estratégicas na interseção entre ',
      textStrong: 'computação quântica e aplicações do mundo real',
      textAfter:
        '. Ele reúne especialistas de diferentes áreas para promover ações concretas voltadas aos desafios de segurança alimentar e proteção ambiental.',
      stats: {
        countdownLabel: 'Contagem para o início',
        days: 'Dias',
        hours: 'Horas',
        min: 'Min',
        sec: 'Seg',
        hostedLabel: 'Sediado em',
        hostedValue: 'CBPF / Rio · BR',
        programmeLabel: 'Programação',
        programmeValue: '3 dias / 30 nov → 02 dez',
      },
    },
    programme: {
      eyebrow: 'Programação',
      title: 'Três dias, uma missão',
      subtitle:
        'O hackathon acontece junto a um workshop e a uma escola preparatória, de meados de novembro até a cerimônia de encerramento em 2 de dezembro.',
      note: 'Os horários marcados como TBA ainda estão sendo finalizados e serão confirmados mais perto do evento.',
      days: [
        {
          id: 'nov30',
          tabLabel: '30 nov — Abertura',
          date: '2026-11-30',
          dayLabel: 'Abertura',
          items: [
            { time: '09:00–09:30', title: 'Café de boas-vindas', tag: 'SOCIAL' },
            { time: '09:30-10:00', title: 'Boas-vindas do Hackathon', tag: 'TALK' },
            { time: '10:00-18:00', title: 'Início do hackathon — participantes começam a trabalhar em equipes', tag: 'HACKATHON' },
          ],
        },
        {
          id: 'dec01',
          tabLabel: '01 dez — Construção',
          date: '2026-12-01',
          dayLabel: 'Construção',
          items: [
            { time: '09:00–09:30', title: 'Café de boas-vindas', tag: 'SOCIAL' },
            { time: '09:30–10:15', title: 'Painel sobre o ecossistema quântico brasileiro. Confirmados: Carla Osthoff (LNCC), Daniel de Haro Moraes (Venturus) e Pierre Duquesne como moderador (Resonance). Aguardando confirmação: INOVA Unicamp.', tag: 'TALK' },
            { time: '10:15–11:30', title: 'Participantes do workshop visitam as equipes do hackathon', tag: 'HACKATHON' },
            { time: '11:30–12:00', title: 'Palestras-relâmpago adicionais ou palestra principal, a confirmar', tag: 'TALK' },
            { time: '12:00–13:00', title: 'Almoço', tag: 'SOCIAL' },
            { time: '13:15–13:30', title: 'Introdução à programação da tarde', tag: 'WORKSHOP' },
            { time: '13:30–14:15', title: 'Palestras-relâmpago sobre casos de uso e aplicações da computação quântica', tag: 'TALK' },
            { time: '14:15–15:00', title: 'Painel sobre segurança alimentar. Confirmados: Jay Amstal (UNEP) e Flavia Galvão Candido (Embrapa). Aguardando confirmação: UNIRIO e UERJ.', tag: 'TALK' },
            { time: '15:00–15:30', title: 'Intervalo para café', tag: 'SOCIAL' },
            { time: '15:30–16:30', title: 'Discussão em pequenos grupos sobre possíveis aplicações, seguida de relatos dos grupos', tag: 'WORKSHOP' },
            { time: '16:30–17:30', title: 'Participantes do hackathon visitam os grupos do workshop', tag: 'HACKATHON' },
          ],
        },
        {
          id: 'dec02',
          tabLabel: '02 dez — Pitch',
          date: '2026-12-02',
          dayLabel: 'Pitch',
          items: [
            { time: '09:00–09:30', title: 'Café de boas-vindas', tag: 'SOCIAL' },
            { time: '09:30–09:45', title: 'Boas-vindas e introdução', tag: 'WORKSHOP' },
            { time: '09:45–10:30', title: 'Palestras-relâmpago sobre casos de uso e aplicações da computação quântica', tag: 'TALK' },
            { time: '10:30–11:15', title: 'Painel sobre proteção ambiental. Confirmados: Wallace Rafael Rocha (IBAMA), Ellen Acioli (IDB ACU) e Luciana Vanni Gatti. Aguardando confirmação: Rosano Ramos (IBAMA). Moderação a definir.', tag: 'TALK' },
            { time: '11:15–12:15', title: 'Discussão em pequenos grupos, seguida de relatos dos grupos', tag: 'WORKSHOP' },
            { time: '12:15–13:15', title: 'Almoço', tag: 'SOCIAL' },
            { time: '13:15–14:00', title: 'Cerimônia conjunta de encerramento do Hackathon e do Workshop — Discursos de abertura. Confirmado: vice-diretor do CBPF. Aguardando confirmação: MCTI, FINEP e o cônsul-geral da Suíça no Rio de Janeiro.', tag: 'CEREMONY' },
            { time: '14:00–15:00', title: 'Painel sobre os impactos sociais e ambientais da tecnologia. Confirmada: Catherine Lefebvre (OQI). Aguardando confirmação: MCTI, o cônsul-geral da Suíça no Rio de Janeiro, Intercept Brasil, CNPEM e Frontiers (moderação).', tag: 'TALK' },
            { time: '15:00–16:00', title: 'Pitches das equipes do hackathon', tag: 'HACKATHON' },
            { time: '16:00–16:30', title: 'Intervalo para café e deliberação do júri', tag: 'HACKATHON' },
            { time: '16:30–16:45', title: 'Apresentação dos resultados do workshop', tag: 'WORKSHOP' },
            { time: '16:45–17:00', title: 'Cerimônia de premiação do hackathon', tag: 'CEREMONY' },
            { time: '17:00–18:30', title: 'Coquetel de encerramento', tag: 'SOCIAL' },
          ],
        },
      ],
    },
    participate: {
      eyebrow: 'Participação',
      title: 'Venha para o Rio de Janeiro',
      text: 'Participe do Quantum Computing Applications for Food Security and Environmental Protection Regional Event, sediado no CBPF.',
      subscribe: 'Inscreva-se aqui',
      ctaDisabled: 'Inscrições em breve',
      location: 'CBPF, Rio de Janeiro, Brasil',
      locationFull: 'Centro Brasileiro de Pesquisas Físicas (CBPF) — Rua Dr. Xavier Sigaud, 150, Urca, Rio de Janeiro, RJ, Brasil',
    },
    partners: {
      eyebrow: 'Parceiros',
      title: 'Realização conjunta',
      intro:
        'Este evento regional é realizado através da colaboração entre o Centro Brasileiro de Pesquisas Físicas (CBPF), Open Quantum Institute (OQI), ICTP-SAIFR, Venturus Centro de Inovação Tecnológica e o Banco Interamericano de Desenvolvimento (BID/IDB), além de parceiros-chave que apoiam o desenvolvimento quântico.',
      items: [
        { id: 'cbpf', tag: 'ANFITRIÃO', name: 'CBPF', subtitle: 'Centro Brasileiro de Pesquisas Físicas', logo: '/logos/cbpf.png' },
        { id: 'oqi', tag: 'LÍDER', name: 'OQI', subtitle: 'Open Quantum Institute', logo: '/logos/oqi.png' },
        { id: 'ictp', tag: 'PARCEIRO', name: 'ICTP-SAIFR', subtitle: 'International Centre for Theoretical Physics', logo: '/logos/ictp-saifr.png' },
        { id: 'venturus', tag: 'PARCEIRO', name: 'Venturus', subtitle: 'Centro de Inovação Tecnológica', logo: '/logos/venturus.png' },
        // { id: 'idb', tag: 'PARCEIRO', name: 'IDB', subtitle: 'Banco Interamericano de Desenvolvimento', logo: '' },
      ],
    },
    footer: {
      tagline: 'Computação Quântica Aplicada à Segurança Alimentar e Proteção Ambiental — CBPF, Rio de Janeiro',
      credit: 'Sediado pelo CBPF · Uma iniciativa regional do Open Quantum Institute · Organizado com a Venturus',
    },
  },
} as const;

export type Lang = keyof typeof translations;
export const LANGS: Lang[] = ['en', 'pt'];

// Kickoff instant used by the countdown — Nov 30, 2026, 09:00 America/Sao_Paulo (UTC-3).
export const KICKOFF_ISO = '2026-11-30T09:00:00-03:00';

// Google Maps link for the CBPF venue, provided by the organizers.
export const MAPS_URL = 'https://maps.app.goo.gl/XZivmuofgwaCZuai8';
