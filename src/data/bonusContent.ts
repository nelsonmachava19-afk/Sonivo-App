export interface BonusActionItem {
  id: string;
  emoji: string;
  title: string;
  details: string[];
}

export interface BonusContent {
  title: string;
  emoji: string;
  objective: string;
  whyItMatters: string;
  actions: BonusActionItem[];
  checklistItems: { id: string; emoji: string; label: string }[];
}

export const bonusContent: BonusContent = {
  title: "Fechar o assunto para dormir em paz",
  emoji: "🕊️",
  objective: "Ajudar você a não ir dormir com problemas \"abertos\" na cabeça, para conseguir deitar já em paz.",
  whyItMatters: "Quando existe um problema aberto (com alguém ou só com você), a mente entende assim:\n\n\"ainda não acabou\".\n\nEntão ela fica repetindo o filme na cabeça: lembranças, medo, raiva, dúvidas, \"e se…\".\n\nIsso mantém a mente ligada e o sono não vem.\n\nA solução não é na cama.\n\nA solução é FECHAR O ASSUNTO durante o dia, para deitar já em paz.",
  actions: [
    {
      id: "bonus-fechar",
      emoji: "🕊️",
      title: "Feche o assunto (mesmo sem final perfeito)",
      details: [
        "Pense no problema que não te dá paz.",
        "Pergunte: \"O que está aberto aqui?\"",
        "Seu objetivo não é resolver perfeito. Seu objetivo é FECHAR.",
        "Frase-chave: \"Deu o que deu. Chega. A vida continua.\""
      ]
    },
    {
      id: "bonus-pessoa",
      emoji: "🤝",
      title: "Se o problema envolve outra pessoa: dê o seu ponto final",
      details: [
        "Mande uma mensagem curta pedindo uma última conversa (pode ser por áudio).",
        "Fale o que precisa falar e finalize, sem briga e sem implorar.",
        "Exemplo simples: \"Eu só queria encerrar isso em paz. Desejo que você fique bem. Eu vou seguir a minha vida.\"",
        "Se a pessoa responder: ótimo. Se não responder: você já fechou do seu lado. O ponto final é seu."
      ]
    },
    {
      id: "bonus-seu",
      emoji: "🧠",
      title: "Se o problema é só seu (dívida, saúde, futuro): decida o próximo passo",
      details: [
        "Problema sem ação vira ansiedade. Então faça assim:",
        "1) Escolha UMA ação pequena para amanhã (ex: ligar, procurar, pagar uma parte, marcar consulta).",
        "2) Anote em 1 linha: \"Amanhã eu faço ____.\"",
        "3) Depois disso, feche o assunto por hoje.",
        "Frase-chave: \"Hoje já está feito. Amanhã eu continuo.\""
      ]
    },
    {
      id: "bonus-entregar",
      emoji: "🙏",
      title: "Antes de deitar: entregue e solte",
      details: [
        "Faça uma oração curta ou 30 segundos de silêncio.",
        "Diga: \"Eu já fechei o que dava hoje. Agora eu descanso.\""
      ]
    }
  ],
  checklistItems: [
    { id: "bonus-c1", emoji: "🕊️", label: "Fechei o assunto hoje" },
    { id: "bonus-c2", emoji: "🤝", label: "Se envolvia alguém, eu dei meu ponto final" },
    { id: "bonus-c3", emoji: "🧠", label: "Se era só meu, eu defini 1 ação para amanhã" },
    { id: "bonus-c4", emoji: "🙏", label: "Entreguei e fui dormir em paz" }
  ]
};
