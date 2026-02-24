interface FinalScreenProps {
  onBack: () => void;
  onRepeatPlan: () => void;
}

const FinalScreen = ({ onBack, onRepeatPlan }: FinalScreenProps) => {

  return (
    <div className="min-h-screen pb-8">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border/30">
        <div className="container py-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-xl flex items-center justify-center bg-card/40 hover:bg-card/60 transition-colors"
            >
              ←
            </button>
            <h1 className="text-xl font-semibold text-foreground glow-text">🏁 Conclusão</h1>
          </div>
        </div>
      </header>

      <div className="container space-y-6 pt-6">
        {/* Self Assessment - Content Card */}
        <div className="glass-card p-5 space-y-4">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            📊 Autoavaliação Simples
          </h2>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-medium text-foreground text-sm">Objetivo:</h3>
              <p className="text-muted-foreground text-sm">
                Ajudar você a perceber, por conta própria, o que melhorou e o que ainda precisa de ajuste.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-medium text-foreground text-sm">Como fazer:</h3>
              <p className="text-muted-foreground text-sm">
                Pare por 2 minutos, sem pressa. Pense com sinceridade sobre sua última semana.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-medium text-foreground text-sm">Pergunte a si mesmo:</h3>
              <div className="space-y-1 text-muted-foreground text-sm">
                <p>😴 Estou pegando no sono mais rápido?</p>
                <p>🌙 Meu sono ficou mais pesado e contínuo?</p>
                <p>☀️ Estou acordando com mais energia?</p>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-medium text-foreground text-sm">Depois reflita:</h3>
              <div className="space-y-1 text-muted-foreground text-sm">
                <p>• O que mais me ajudou nesses dias?</p>
                <p>• Quais passos eu não segui direito?</p>
                <p>• O que posso melhorar a partir de hoje?</p>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-medium text-foreground text-sm">Importante:</h3>
              <p className="text-muted-foreground text-sm">
                Não existe resposta certa ou errada. O objetivo não é perfeição, é consciência.
              </p>
            </div>

            <div className="pt-2 border-t border-border/30">
              <p className="text-foreground italic text-sm text-center">
                "Quando você entende o que funciona no seu corpo, fica mais fácil repetir e melhorar."
              </p>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="glass-card p-5 space-y-4">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            📋 Resumo do que foi aplicado
          </h2>
          <div className="space-y-3 text-muted-foreground">
            <p>🔁 Continue os hábitos mesmo depois dos 7 dias — esses 7 hábitos devem fazer parte da sua vida daqui pra frente.</p>
            <p>🔄 Repita o plano se quiser reforçar.</p>
            <p>🌙 Mantenha a rotina da noite como base.</p>
          </div>
        </div>

        {/* How to continue */}
        <div className="glass-card p-5 space-y-4">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            🚀 Como continuar
          </h2>
          <div className="space-y-3 text-muted-foreground">
            <p>🕒 Mantenha o horário e a rotina da noite como base.</p>
            <p>🔁 Repita o plano por mais 7 dias se sentir que ainda precisa.</p>
          </div>
        </div>

        {/* Repeat Plan Button */}
        <button
          onClick={onRepeatPlan}
          className="w-full py-4 rounded-2xl font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, hsl(270 60% 55%) 0%, hsl(270 50% 40%) 100%)'
          }}
        >
          👉 Repetir Plano de 7 Dias
        </button>
      </div>
    </div>
  );
};

export default FinalScreen;
