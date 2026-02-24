import { daysContent } from '@/data/daysContent';

interface ProgressScreenProps {
  completedDays: number[];
  onBack: () => void;
}

const ProgressScreen = ({ completedDays, onBack }: ProgressScreenProps) => {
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
            <h1 className="text-xl font-semibold text-foreground glow-text">📈 Meu Progresso</h1>
          </div>
        </div>
      </header>

      <div className="container space-y-6 pt-6">
        {/* Progress visualization */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4 text-center">
            Sua Jornada de 7 Dias
          </h2>
          
          <div className="flex justify-center gap-2 mb-6">
            {daysContent.map((day) => (
              <div 
                key={day.day}
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-semibold transition-all ${
                  completedDays.includes(day.day)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card/60 text-muted-foreground border border-border/30'
                }`}
              >
                {completedDays.includes(day.day) ? '✓' : day.day}
              </div>
            ))}
          </div>

          <p className="text-center text-muted-foreground">
            {completedDays.length} de 7 dias concluídos
          </p>
        </div>

        {/* Progress bar */}
        <div className="glass-card p-5">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Progresso</span>
            <span className="text-foreground font-medium">{Math.round((completedDays.length / 7) * 100)}%</span>
          </div>
          <div className="h-3 bg-card/60 rounded-full overflow-hidden">
            <div 
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${(completedDays.length / 7) * 100}%`,
                background: 'linear-gradient(90deg, hsl(270 60% 55%) 0%, hsl(270 70% 65%) 100%)'
              }}
            />
          </div>
        </div>

        {/* Messages */}
        <div className="glass-card p-5 space-y-4">
          <h3 className="font-semibold text-foreground">💡 Como entender seu progresso</h3>
          <div className="space-y-3 text-muted-foreground text-sm">
            <p>📍 Cada dia concluído é um passo.</p>
            <p>🌱 Se você falhar um dia, volte no dia seguinte sem culpa — é só começar de onde parou.</p>
          </div>
        </div>

        <div className="glass-card p-5 text-center">
          <p className="text-foreground">🔁 Seu corpo aprende com repetição.</p>
        </div>
      </div>
    </div>
  );
};

export default ProgressScreen;
