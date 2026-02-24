export interface ActionItem {
  id: string;
  emoji: string;
  title: string;
  details: string[];
}

export interface DayContent {
  day: number;
  title: string;
  emoji: string;
  objective: string;
  whyItMatters: string;
  actions: ActionItem[];
  checklistItems: { id: string; emoji: string; label: string }[];
}

export const daysContent: DayContent[] = [
  {
    day: 1,
    title: "Ajustar o Relógio do Corpo",
    emoji: "☀️",
    objective: "Ajudar o corpo a entender quando é hora de ficar ativo e quando é hora de dormir.",
    whyItMatters: "Quando o corpo não sabe diferenciar bem o dia da noite, o sono fica desregulado. A pessoa sente sono fora de hora, demora a adormecer à noite e acorda cansada. Ao ajustar isso logo no primeiro dia, o corpo começa a liberar o sono no horário certo.",
    actions: [
      {
        id: "d1-luz",
        emoji: "🌞",
        title: "Pegar luz natural pela manhã (10–20 min)",
        details: [
          "Assim que acordar, vá para um lugar com luz do dia (janela, quintal, rua).",
          "Olhe para a luz do ambiente (não para o sol).",
          "Fique 10 a 20 minutos."
        ]
      },
      {
        id: "d1-agua",
        emoji: "💧",
        title: "Beber 2 copos de água ao acordar",
        details: [
          "Deixe a água já pronta perto da cama ou na cozinha.",
          "Ao acordar, beba 1 copo e depois o outro (não precisa beber tudo de uma única vez, pode ser em pausas de 5 minutos).",
          "Se não conseguir 2, comece com 1 e aumente no dia seguinte."
        ]
      },
      {
        id: "d1-cochilo",
        emoji: "😴",
        title: "Evitar cochilos durante o dia",
        details: [
          "Se bater sono, levante e faça algo leve por 5 minutos (andar, lavar o rosto).",
          "Se precisar dormir, faça um cochilo curto: 10 a 20 minutos no máximo.",
          "Evite cochilar depois das 15h."
        ]
      }
    ],
    checklistItems: [
      { id: "d1-c1", emoji: "🌞", label: "Peguei Luz do Dia" },
      { id: "d1-c2", emoji: "💧", label: "Bebi água" },
      { id: "d1-c3", emoji: "😴", label: "Evitei cochilos" }
    ]
  },
  {
    day: 2,
    title: "Preparar o Corpo Durante o Dia",
    emoji: "🚶",
    objective: "Evitar aquele cansaço estranho que não é sono de verdade e reduzir a tensão do corpo acumulada ao longo do dia.",
    whyItMatters: "Quando o corpo passa o dia muito parado, a energia fica \"presa\" e não é bem usada. À noite, essa energia vira inquietação, agitação e dificuldade para dormir. Quando o corpo se movimenta e gasta energia durante o dia, o sono vem mais fácil à noite.",
    actions: [
      {
        id: "d2-movimento",
        emoji: "🚶",
        title: "Movimento leve (caminhada, escadas, alongar)",
        details: [
          "Faça 10 a 20 minutos de movimento leve (caminhar já serve).",
          "Se não der, faça de forma dividida 5 minutos de movimento 3 vezes por dia, de manhã à tarde e à noite.",
          "Escadas, alongar e arrumar a casa também contam."
        ]
      },
      {
        id: "d2-hidratar",
        emoji: "💧",
        title: "Beber água ao longo do dia",
        details: [
          "Tenha uma garrafa por perto e dê goles durante o dia.",
          "Regra simples: um copo ao acordar, um no meio da manhã, um à tarde e um no fim do dia."
        ]
      },
      {
        id: "d2-cafe",
        emoji: "☕",
        title: "Evitar café e energéticos após 15h",
        details: [
          "Se você toma café, pare depois das 15h.",
          "Troque por água, chá sem cafeína ou suco natural.",
          "Se você é muito dependente, reduza aos poucos (não precisa cortar de uma vez)."
        ]
      }
    ],
    checklistItems: [
      { id: "d2-c1", emoji: "🚶", label: "Fiz movimentos leves" },
      { id: "d2-c2", emoji: "💧", label: "Hidratei-me bem" },
      { id: "d2-c3", emoji: "☕", label: "Cortei estimulantes" }
    ]
  },
  {
    day: 3,
    title: "Desacelerar a Mente",
    emoji: "🧠",
    objective: "Ajudar a mente a desligar à noite.",
    whyItMatters: "Quando a mente está cheia de pensamentos, preocupações e ideias, o sono não vem. Mesmo deitado, a pessoa fica pensando e o corpo não relaxa. Ao acalmar a mente antes de dormir, o corpo entende que é hora de descansar.",
    actions: [
      {
        id: "d3-respiracao",
        emoji: "🫁",
        title: "Técnica simples de respiração",
        details: [
          "Sente ou deite confortável.",
          "Puxe o ar para dentro pelo nariz contando lentamente até 4, segure o ar por 2 segundos e depois solte o ar pela boca contando lentamente até 6.",
          "Repita por 3 a 5 minutos. Se der, faça 7 minutos."
        ]
      },
      {
        id: "d3-pensamentos",
        emoji: "💬",
        title: "Substituir pensamentos acelerados por frases curtas",
        details: [
          "Quando vier um pensamento forte, não lute com ele.",
          "Repita uma frase positiva, curta e simples na cabeça, devagar.",
          "Exemplo: \"Eu sou paz\" / \"Eu sou calmo\" / \"Eu sou sono\"."
        ]
      },
      {
        id: "d3-conversas",
        emoji: "🚫",
        title: "Evitar conversas pesadas à noite",
        details: [
          "Evite brigas, assuntos estressantes e problemas perto da hora de dormir.",
          "Se precisar falar, deixe para outro horário.",
          "Troque por algo leve: música calma, conversa tranquila ou silêncio."
        ]
      },
      {
        id: "d3-paz",
        emoji: "🕊️",
        title: "Buscar paz antes de dormir (oração + conforto)",
        details: [
          "Antes de dormir, faça algo que traga paz para a sua mente. Pode ser uma oração, uma conversa com Deus, ou um momento de silêncio agradecendo o dia.",
          "Se puder, tente dormir mais cedo. Quando passamos muito da hora, a mente \"acorda de novo\" e o sono fica mais difícil.",
          "Ajuste o corpo para ficar confortável: Mude a posição, use a almofada como apoio, estique ou dobre as pernas, fique do jeito que te faz sentir mais calmo.",
          "Não existe posição certa. O certo é o que faz seu corpo relaxar e sua mente desacelerar.",
          "Fique assim por alguns minutos, respirando devagar, até sentir o corpo mais solto e a mente mais tranquila."
        ]
      }
    ],
    checklistItems: [
      { id: "d3-c1", emoji: "🫁", label: "Fiz a técnica de respiração" },
      { id: "d3-c2", emoji: "🧠", label: "Acalmei a mente" },
      { id: "d3-c3", emoji: "🚫", label: "Evitei assuntos pesados" },
      { id: "d3-c4", emoji: "🕊️", label: "Busquei paz antes de dormir" }
    ]
  },
  {
    day: 4,
    title: "Desligar das Telas",
    emoji: "📵",
    objective: "Permitir que o sono apareça naturalmente.",
    whyItMatters: "Quando a pessoa fica muito tempo no celular ou na TV antes de dormir, o cérebro entende que ainda é hora de ficar acordado. Isso atrasa o sono e faz a mente ficar ligada. Quando as telas são desligadas mais cedo, o corpo relaxa e o sono vem com mais facilidade.",
    actions: [
      {
        id: "d4-telas",
        emoji: "📱",
        title: "Desligar telas 1 hora antes de dormir",
        details: [
          "Defina um horário e cumpra: \"a partir de X horas, sem tela\".",
          "Se for difícil, comece com 30 minutos e aumente depois.",
          "Deixe o celular longe da cama (mesa, cadeira, outro canto)."
        ]
      },
      {
        id: "d4-horario",
        emoji: "🕰️",
        title: "Criar um \"horário de desaceleração\"",
        details: [
          "Use esse horário para coisas leves: banho, alongar, arrumar o quarto, ler algo simples.",
          "Evite notícias, discussões e conteúdos agitados.",
          "O objetivo é deixar o corpo \"manso\" para dormir."
        ]
      },
      {
        id: "d4-noturno",
        emoji: "🌙",
        title: "Usar modo noturno se precisar do celular",
        details: [
          "Ative modo noturno / luz quente / brilho baixo.",
          "Evite redes sociais e vídeos curtos.",
          "Use só para o básico (alarme, mensagem rápida, música calma)."
        ]
      }
    ],
    checklistItems: [
      { id: "d4-c1", emoji: "📱", label: "Reduzi telas" },
      { id: "d4-c2", emoji: "🕰️", label: "Respeitei o horário" },
      { id: "d4-c3", emoji: "🌙", label: "Fiz algo calmo" }
    ]
  },
  {
    day: 5,
    title: "Preparar o Ambiente do Sono",
    emoji: "🛏️",
    objective: "Transformar o quarto em um sinal de descanso.",
    whyItMatters: "Quando o quarto está muito claro, barulhento ou quente, o corpo não consegue relaxar de verdade. Isso faz o sono ficar leve, quebrado ou demorar a chegar. Um quarto bem preparado ajuda o corpo a relaxar e a dormir mais profundamente.",
    actions: [
      {
        id: "d5-ambiente",
        emoji: "🌙",
        title: "Quarto escuro, silencioso e fresco",
        details: [
          "Apague luzes fortes e use pouca luz no fim da noite.",
          "Reduza barulho (feche janela, avise em casa, use som baixo e constante se precisar).",
          "Deixe o quarto mais fresco possível (ventilador, roupa leve, coberta adequada)."
        ]
      },
      {
        id: "d5-ajustar",
        emoji: "💡",
        title: "Ajustar luz, barulho e temperatura",
        details: [
          "Luz: quanto mais escuro, melhor. Se não der, use uma luz bem fraca.",
          "Barulho: O ideal é silêncio. Se não for possível, use um som baixo e contínuo, como um ventilador ou um áudio calmo, para diminuir outros barulhos.",
          "Temperatura: nem calor nem frio extremo. Ajuste com roupa/lençol."
        ]
      },
      {
        id: "d5-preparar",
        emoji: "🧹",
        title: "Preparar o quarto antes de deitar",
        details: [
          "Arrume o básico (cama, roupa, água).",
          "Deixe tudo pronto para não levantar depois.",
          "Transforme isso em rotina de 3 minutos."
        ]
      }
    ],
    checklistItems: [
      { id: "d5-c1", emoji: "🛏️", label: "Quarto ajustado" },
      { id: "d5-c2", emoji: "💡", label: "Luz controlada" },
      { id: "d5-c3", emoji: "🌙", label: "Ambiente pronto" }
    ]
  },
  {
    day: 6,
    title: "Criar a Rotina da Noite",
    emoji: "🌙",
    objective: "Ensinar o corpo que é hora de dormir.",
    whyItMatters: "O corpo aprende por repetição. Quando você faz a mesma rotina, ele entende: \"agora é hora de dormir\". Isso reduz a ansiedade e faz o sono vir com menos esforço.",
    actions: [
      {
        id: "d6-banho",
        emoji: "🚿",
        title: "Banho morno ou higiene noturna",
        details: [
          "Banho morno (não muito quente) por alguns minutos, ou lave rosto e dentes com calma.",
          "A ideia é desacelerar, não \"acordar\"."
        ]
      },
      {
        id: "d6-alongamento",
        emoji: "🧘",
        title: "Alongamento leve",
        details: [
          "Faça 3 a 5 minutos de alongamento bem leve (pescoço, ombros, costas, pernas).",
          "Não é exercício pesado. É só soltar o corpo."
        ]
      },
      {
        id: "d6-respiracao",
        emoji: "🌬️",
        title: "Respiração guiada",
        details: [
          "Use o mesmo padrão do Dia 3 por 3 a 7 minutos.",
          "Se estiver muito agitado, faça mais tempo."
        ]
      },
      {
        id: "d6-silencio",
        emoji: "📖",
        title: "Silêncio ou leitura leve",
        details: [
          "Se for ler, escolha algo leve (nada que prenda demais).",
          "Se preferir, só fique no silêncio com respiração lenta."
        ]
      }
    ],
    checklistItems: [
      { id: "d6-c1", emoji: "🌙", label: "Segui o ritual" },
      { id: "d6-c2", emoji: "🌬️", label: "Fiz a técnica de respiração" },
      { id: "d6-c3", emoji: "📴", label: "Desliguei do dia" }
    ]
  },
  {
    day: 7,
    title: "Horário Fixo + Consolidação",
    emoji: "⏰",
    objective: "Ensinar o corpo a dormir e acordar na mesma hora.",
    whyItMatters: "Quando você repete horário e rotina, o corpo começa a dormir no \"automático\". Isso melhora o sono profundo e ajuda a acordar com mais energia.",
    actions: [
      {
        id: "d7-horario",
        emoji: "⏰",
        title: "Definir horário fixo para dormir e acordar",
        details: [
          "Escolha um horário realista para dormir e para acordar.",
          "Mantenha por 7 dias seguidos.",
          "Se não der perfeito, mantenha pelo menos o horário de acordar."
        ]
      }
    ],
    checklistItems: [
      { id: "d7-c1", emoji: "⏰", label: "Horário definido" }
    ]
  }
];
