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
        'A regional hackathon and workshop bringing together experts and innovators to explore how quantum computing can solve critical real-world challenges — part of a global initiative led by the Open Quantum Institute (OQI).',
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
      subtitle: 'The three-day programme includes a hackathon, a workshop and a joint closing ceremony.',
      days: [
        {
          id: 'nov30',
          tabLabel: 'Nov 30',
          date: '2026-11-30',
          dayLabel: 'Hackathon',
          items: [
            { time: '08:00–09:00', title: 'Registration', tag: 'HACKATHON' },
            { time: '09:00–10:00', title: 'Welcome and introduction to the challenges', tag: 'HACKATHON' },
            { time: '10:00–17:00', title: 'Hacking with mentor support', tag: 'HACKATHON' },
            {
              time: 'Time TBC',
              title: 'International mobility opportunities for students and young researchers',
              tag: 'TALK',
              speakers: 'Pedro Capra (Swissnex)',
            },
            {
              time: '17:30',
              title: 'Quantum laboratory visit',
              tag: 'HACKATHON',
              speakers: 'Alexandre Martins (CBPF)',
            },
          ],
        },
        {
          id: 'dec01',
          tabLabel: 'Dec 1',
          date: '2026-12-01',
          dayLabel: 'Workshop and Hackathon',
          note: 'The hackathon continues alongside the workshop throughout the day.',
          items: [
            { time: '08:50–09:15', title: 'Welcome coffee and workshop introduction', tag: 'WORKSHOP' },
            {
              time: '09:15–10:15',
              title: 'Brazil’s quantum ecosystem panel',
              tag: 'WORKSHOP',
              speakers: 'Carla Osthoff (LNCC), Daniel de Haro Moraes (Venturus), Newton Frateschi (UNICAMP / Hub de Campinas), Felipe Fanchini (UNESP / HIAE)',
              chair: 'Chair: Pierre Duquesne (Resonance)',
            },
            {
              time: '10:15–10:45',
              title: 'Flash talks: The quantum ecosystem and its challenges',
              tag: 'WORKSHOP',
              speakers: 'Alejandro Fernandez (RIPAISC), Gustavo Arruda (CEO, QuaTI)',
            },
            { time: '10:45–12:00', title: 'Workshop participants meet the hackathon teams', tag: 'HACKATHON + WORKSHOP' },
            { time: '12:00–13:00', title: 'Lunch', tag: 'SOCIAL' },
            { time: '13:00–13:15', title: 'Afternoon introduction', tag: 'WORKSHOP' },
            {
              time: '13:15–14:15',
              title: 'Flash talks on quantum computing applications',
              tag: 'WORKSHOP',
              speakers: 'Thereza Christina de Lacerda Paiva (UFRJ), Erico Teixeira (Venturus), Felipe Fanchini (UNESP / HIAE), Rosiane de Freitas-Rodrigues (IComp/UFAM), Leandro Bezerra de Lima (UFMS)',
            },
            {
              time: '14:15–15:00',
              title: 'Computational challenges in food security',
              tag: 'WORKSHOP',
              speakers: 'Flavia Galvão Candido (EMBRAPA), Alessandra Pereira (UNIRIO), Julliana Ayres (UERJ)',
              chair: 'Chair: Jay Amstel (UNEP)',
            },
            { time: '15:00–15:30', title: 'Coffee break', tag: 'SOCIAL' },
            { time: '15:30–17:00', title: 'Small-group ideation on challenges, potential quantum approaches and partnerships', tag: 'WORKSHOP' },
            { time: '17:00–17:30', title: 'Hackathon participants visit the workshop groups', tag: 'HACKATHON + WORKSHOP' },
            { time: '18:30', title: 'Cocktail reception on the Swissnex rooftop (by invitation only)', tag: 'SOCIAL' },
          ],
        },
        {
          id: 'dec02',
          tabLabel: 'Dec 2',
          date: '2026-12-02',
          dayLabel: 'Workshop and Closing Ceremony',
          items: [
            { time: '08:50–09:15', title: 'Welcome coffee and introduction', tag: 'WORKSHOP' },
            {
              time: '09:15–10:30',
              title: 'Flash talks on quantum computing applications',
              tag: 'WORKSHOP',
              speakers: 'Vinicius Luz Oliveira (CBPF / OQI), Guilherme Penello Temporão (PUC-Rio / Stone), Matthias Steiner (Bradesco / Kunumi), Roberto Sarthour (Exxon / CBPF)',
            },
            {
              time: '10:30–11:15',
              title: 'Computational challenges in environmental protection',
              tag: 'WORKSHOP',
              speakers: 'Ellen Acioli (IDB ACU), Rossano Ramos (IBAMA), Luciana Vanni Gatti (INPE)',
              chair: 'Chair: Wallace Rafael Rocha (IBAMA)',
            },
            { time: '11:15–12:15', title: 'Small-group brainstorming and discussion', tag: 'WORKSHOP' },
            { time: '12:15–13:15', title: 'Lunch', tag: 'SOCIAL' },
            {
              time: '13:15–13:45',
              title: 'Opening remarks',
              tag: 'CEREMONY',
              speakers: 'André Massaferri Rodrigues (CBPF, HEP Group Coordinator), Ulisses Campoi Martins Rosa (MCTI), Michael Schweizer (Consul General of Switzerland in Rio de Janeiro)',
              noteBefore: 'Hackathon teams will submit their projects in the morning and rehearse their pitches.',
              section: 'Closing ceremony',
            },
            {
              time: '13:45–14:00',
              title: 'Keynote: The State of Quantum',
              tag: 'CEREMONY',
              speakers: 'Daniel de Haro Moraes (Venturus) and Marcos Cesar de Oliveira (UNICAMP)',
            },
            {
              time: '14:00–14:45',
              title: 'Technology’s societal and environmental impacts',
              tag: 'CEREMONY',
              speakers: 'Rodrigo Capaz (CNPEM), Catherine Lefebvre (OQI), Ellen Acioli (IDB ACU), Ulisses Campoi Martins Rosa (MCTI)',
              chair: 'Chair: Daniel de Haro Moraes (Venturus)',
            },
            { time: '14:45–16:00', title: 'Hackathon pitches and questions', tag: 'HACKATHON' },
            { time: '16:00–16:30', title: 'Coffee break and jury deliberation', tag: 'CEREMONY' },
            { time: '16:30–16:45', title: 'Presentation of workshop outcomes', tag: 'WORKSHOP' },
            { time: '16:45–17:00', title: 'Awards ceremony', tag: 'CEREMONY' },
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
        'This regional event is made possible through the collaboration of the Centro Brasileiro de Pesquisas Físicas (CBPF), Open Quantum Institute (OQI), Venturus Centro de Inovação Tecnológica and the Inter-American Development Bank (IDB), along with key partners supporting quantum development.',
      items: [
        { id: 'cbpf', tag: 'HOST', name: 'CBPF', subtitle: 'Centro Brasileiro de Pesquisas Físicas', logo: '/logos/cbpf.png' },
        { id: 'oqi', tag: 'LEAD', name: 'OQI', subtitle: 'Open Quantum Institute', logo: '/logos/oqi.png' },
        // { id: 'ictp', tag: 'PARTNER', name: 'ICTP-SAIFR', subtitle: 'International Centre for Theoretical Physics', logo: '/logos/ictp-saifr.png' },
        { id: 'venturus', tag: 'CO-ORGANIZER', name: 'Venturus', subtitle: 'Centro de Inovação Tecnológica', logo: '/logos/venturus.png' },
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
        'Um hackathon e workshop regional que reúne especialistas e inovadores para explorar como a computação quântica pode resolver desafios reais críticos — parte de uma iniciativa global liderada pelo Open Quantum Institute (OQI).',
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
      subtitle: 'A programação de três dias inclui um hackathon, um workshop e uma cerimônia conjunta de encerramento.',
      days: [
        {
          id: 'nov30',
          tabLabel: '30 nov',
          date: '2026-11-30',
          dayLabel: 'Hackathon',
          items: [
            { time: '08:00–09:00', title: 'Credenciamento', tag: 'HACKATHON' },
            { time: '09:00–10:00', title: 'Boas-vindas e apresentação dos desafios', tag: 'HACKATHON' },
            { time: '10:00–17:00', title: 'Desenvolvimento dos projetos com apoio de mentores', tag: 'HACKATHON' },
            {
              time: 'Horário a confirmar',
              title: 'Oportunidades de mobilidade internacional para estudantes e jovens pesquisadores',
              tag: 'PALESTRA',
              speakers: 'Pedro Capra (Swissnex)',
            },
            {
              time: '17:30',
              title: 'Visita ao laboratório quântico',
              tag: 'HACKATHON',
              speakers: 'Alexandre Martins (CBPF)',
            },
          ],
        },
        {
          id: 'dec01',
          tabLabel: '1 dez',
          date: '2026-12-01',
          dayLabel: 'Workshop e Hackathon',
          note: 'O hackathon continua em paralelo ao workshop durante todo o dia.',
          items: [
            { time: '08:50–09:15', title: 'Café de boas-vindas e apresentação do workshop', tag: 'WORKSHOP' },
            {
              time: '09:15–10:15',
              title: 'Painel sobre o ecossistema quântico brasileiro',
              tag: 'WORKSHOP',
              speakers: 'Carla Osthoff (LNCC), Daniel de Haro Moraes (Venturus), Newton Frateschi (UNICAMP / Hub de Campinas), Felipe Fanchini (UNESP / HIAE)',
              chair: 'Moderação: Pierre Duquesne (Resonance)',
            },
            {
              time: '10:15–10:45',
              title: 'Palestras-relâmpago: Ecossistema quântico e seus desafios',
              tag: 'WORKSHOP',
              speakers: 'Alejandro Fernandez (RIPAISC), Gustavo Arruda (CEO, QuaTI)',
            },
            { time: '10:45–12:00', title: 'Participantes do workshop se encontram com as equipes do hackathon', tag: 'HACKATHON + WORKSHOP' },
            { time: '12:00–13:00', title: 'Almoço', tag: 'SOCIAL' },
            { time: '13:00–13:15', title: 'Apresentação da programação da tarde', tag: 'WORKSHOP' },
            {
              time: '13:15–14:15',
              title: 'Palestras-relâmpago sobre aplicações da computação quântica',
              tag: 'WORKSHOP',
              speakers: 'Thereza Christina de Lacerda Paiva (UFRJ), Erico Teixeira (Venturus), Felipe Fanchini (UNESP / HIAE), Rosiane de Freitas-Rodrigues (IComp/UFAM), Leandro Bezerra de Lima (UFMS)',
            },
            {
              time: '14:15–15:00',
              title: 'Desafios computacionais em segurança alimentar',
              tag: 'WORKSHOP',
              speakers: 'Flavia Galvão Candido (EMBRAPA), Alessandra Pereira (UNIRIO), Julliana Ayres (UERJ)',
              chair: 'Moderação: Jay Amstel (UNEP)',
            },
            { time: '15:00–15:30', title: 'Intervalo para café', tag: 'SOCIAL' },
            { time: '15:30–17:00', title: 'Geração de ideias em pequenos grupos sobre desafios, possíveis abordagens quânticas e parcerias', tag: 'WORKSHOP' },
            { time: '17:00–17:30', title: 'Participantes do hackathon visitam os grupos do workshop', tag: 'HACKATHON + WORKSHOP' },
            { time: '18:30', title: 'Coquetel no rooftop da Swissnex (exclusivo para convidados)', tag: 'SOCIAL' },
          ],
        },
        {
          id: 'dec02',
          tabLabel: '2 dez',
          date: '2026-12-02',
          dayLabel: 'Workshop e Cerimônia de Encerramento',
          items: [
            { time: '08:50–09:15', title: 'Café de boas-vindas e introdução', tag: 'WORKSHOP' },
            {
              time: '09:15–10:30',
              title: 'Palestras-relâmpago sobre aplicações da computação quântica',
              tag: 'WORKSHOP',
              speakers: 'Vinicius Luz Oliveira (CBPF / OQI), Guilherme Penello Temporão (PUC-Rio / Stone), Matthias Steiner (Bradesco / Kunumi), Roberto Sarthour (Exxon / CBPF)',
            },
            {
              time: '10:30–11:15',
              title: 'Desafios computacionais em proteção ambiental',
              tag: 'WORKSHOP',
              speakers: 'Ellen Acioli (IDB ACU), Rossano Ramos (IBAMA), Luciana Vanni Gatti (INPE)',
              chair: 'Moderação: Wallace Rafael Rocha (IBAMA)',
            },
            { time: '11:15–12:15', title: 'Geração de ideias e discussão em pequenos grupos', tag: 'WORKSHOP' },
            { time: '12:15–13:15', title: 'Almoço', tag: 'SOCIAL' },
            {
              time: '13:15–13:45',
              title: 'Pronunciamentos de abertura',
              tag: 'CERIMÔNIA',
              speakers: 'André Massaferri Rodrigues (CBPF, coordenador do Grupo HEP), Ulisses Campoi Martins Rosa (MCTI), Michael Schweizer (cônsul-geral da Suíça no Rio de Janeiro)',
              noteBefore: 'As equipes do hackathon entregarão seus projetos pela manhã e ensaiarão seus pitches.',
              section: 'Cerimônia de encerramento',
            },
            {
              time: '13:45–14:00',
              title: 'Palestra principal: Panorama das tecnologias quânticas',
              tag: 'CERIMÔNIA',
              speakers: 'Daniel de Haro Moraes (Venturus) e Marcos Cesar de Oliveira (UNICAMP)',
            },
            {
              time: '14:00–14:45',
              title: 'Impactos sociais e ambientais da tecnologia',
              tag: 'CERIMÔNIA',
              speakers: 'Rodrigo Capaz (CNPEM), Catherine Lefebvre (OQI), Ellen Acioli (IDB ACU), Ulisses Campoi Martins Rosa (MCTI)',
              chair: 'Moderação: Daniel de Haro Moraes (Venturus)',
            },
            { time: '14:45–16:00', title: 'Pitches do hackathon e perguntas', tag: 'HACKATHON' },
            { time: '16:00–16:30', title: 'Intervalo para café e deliberação do júri', tag: 'CERIMÔNIA' },
            { time: '16:30–16:45', title: 'Apresentação dos resultados do workshop', tag: 'WORKSHOP' },
            { time: '16:45–17:00', title: 'Cerimônia de premiação', tag: 'CERIMÔNIA' },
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
        'Este evento regional é realizado através da colaboração entre o Centro Brasileiro de Pesquisas Físicas (CBPF), Open Quantum Institute (OQI), Venturus Centro de Inovação Tecnológica e o Banco Interamericano de Desenvolvimento (BID/IDB), além de parceiros-chave que apoiam o desenvolvimento quântico.',
      items: [
        { id: 'cbpf', tag: 'ANFITRIÃO', name: 'CBPF', subtitle: 'Centro Brasileiro de Pesquisas Físicas', logo: '/logos/cbpf.png' },
        { id: 'oqi', tag: 'LÍDER', name: 'OQI', subtitle: 'Open Quantum Institute', logo: '/logos/oqi.png' },
        // { id: 'ictp', tag: 'PARCEIRO', name: 'ICTP-SAIFR', subtitle: 'International Centre for Theoretical Physics', logo: '/logos/ictp-saifr.png' },
        { id: 'venturus', tag: 'CO-ORGANIZADOR', name: 'Venturus', subtitle: 'Centro de Inovação Tecnológica', logo: '/logos/venturus.png' },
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
