import { useState, useMemo } from 'react';
import { Info, Moon, TrendingUp, Flag, ChevronRight, Gift } from 'lucide-react';
import DayCard from '@/components/DayCard';
import HowItWorksModal from '@/components/HowItWorksModal';
import DayScreen from '@/components/DayScreen';
import NightRoutineScreen from '@/components/NightRoutineScreen';
import ProgressScreen from '@/components/ProgressScreen';
import FinalScreen from '@/components/FinalScreen';
import BonusScreen from '@/components/BonusScreen';
import { daysContent } from '@/data/daysContent';
import { useLocalStorage } from '@/hooks/useLocalStorage';

type Screen = 'dashboard' | 'day' | 'routine' | 'progress' | 'final' | 'bonus';

const Dashboard = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [checkedItems, setCheckedItems] = useLocalStorage<Record<string, boolean>>('sonivo-checklist', {});

  const handleCheckItem = (id: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const completedDays = useMemo(() => {
    return daysContent
      .filter(day => day.checklistItems.every(item => checkedItems[item.id]))
      .map(day => day.day);
  }, [checkedItems]);

  const recommendedDay = useMemo(() => {
    for (let i = 1; i <= 7; i++) {
      if (!completedDays.includes(i)) {
        return i;
      }
    }
    return 7;
  }, [completedDays]);

  const handleDayClick = (day: number) => {
    setSelectedDay(day);
    setCurrentScreen('day');
  };

  const handleRepeatPlan = () => {
    setCheckedItems({});
    setCurrentScreen('dashboard');
  };

  if (currentScreen === 'day' && selectedDay !== null) {
    const dayContent = daysContent.find(d => d.day === selectedDay)!;
    return (
      <DayScreen 
        dayContent={dayContent}
        onBack={() => setCurrentScreen('dashboard')}
        checkedItems={checkedItems}
        onCheckItem={handleCheckItem}
      />
    );
  }

  if (currentScreen === 'routine') {
    return <NightRoutineScreen onBack={() => setCurrentScreen('dashboard')} />;
  }

  if (currentScreen === 'progress') {
    return <ProgressScreen completedDays={completedDays} onBack={() => setCurrentScreen('dashboard')} />;
  }

  if (currentScreen === 'final') {
    return <FinalScreen onBack={() => setCurrentScreen('dashboard')} onRepeatPlan={handleRepeatPlan} />;
  }

  if (currentScreen === 'bonus') {
    return (
      <BonusScreen 
        onBack={() => setCurrentScreen('dashboard')}
        checkedItems={checkedItems}
        onCheckItem={handleCheckItem}
      />
    );
  }

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <header className="pt-10 pb-6">
        <div className="container">
          <h1 className="text-2xl font-bold text-left font-heading title-shimmer">
            Durma Bem. Acorde Melhor.
          </h1>
        </div>
      </header>

      <div className="container space-y-4">
        {/* Quick Actions - Single Card with 4 Functions */}
        <div className="rounded-2xl p-4 bg-sonivo-lilac/20 border border-sonivo-lilac/30">
          <div className="grid grid-cols-2">
            {/* Como Funciona */}
            <button
              onClick={() => setShowHowItWorks(true)}
              className="flex items-center gap-3 py-3 px-2 border-r border-b border-sonivo-lilac/20 transition-all active:bg-sonivo-lilac/10"
            >
              <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center flex-shrink-0">
                <Info className="w-4 h-4 text-white" />
              </div>
              <span className="text-foreground font-medium text-sm flex-1 text-left">Como Funciona</span>
              <ChevronRight className="w-4 h-4 text-white/50 animate-arrow-pulse" />
            </button>

            {/* Rotina da Noite */}
            <button
              onClick={() => setCurrentScreen('routine')}
              className="flex items-center gap-3 py-3 px-2 border-b border-sonivo-lilac/20 transition-all active:bg-sonivo-lilac/10"
            >
              <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center flex-shrink-0">
                <Moon className="w-4 h-4 text-white" />
              </div>
              <span className="text-foreground font-medium text-sm flex-1 text-left">Rotina da Noite</span>
              <ChevronRight className="w-4 h-4 text-white/50 animate-arrow-pulse" />
            </button>

            {/* Meu Progresso */}
            <button
              onClick={() => setCurrentScreen('progress')}
              className="flex items-center gap-3 py-3 px-2 border-r border-sonivo-lilac/20 transition-all active:bg-sonivo-lilac/10"
            >
              <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <span className="text-foreground font-medium text-sm flex-1 text-left">Meu Progresso</span>
              <ChevronRight className="w-4 h-4 text-white/50 animate-arrow-pulse" />
            </button>

            {/* Conclusão */}
            <button
              onClick={() => setCurrentScreen('final')}
              className="flex items-center gap-3 py-3 px-2 transition-all active:bg-sonivo-lilac/10"
            >
              <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center flex-shrink-0">
                <Flag className="w-4 h-4 text-white" />
              </div>
              <span className="text-foreground font-medium text-sm flex-1 text-left">Conclusão</span>
              <ChevronRight className="w-4 h-4 text-white/50 animate-arrow-pulse" />
            </button>
          </div>
        </div>

        {/* 7 Day Plan */}
        <section className="pt-4">
          <h2 className="text-lg font-semibold text-foreground mb-3 px-1">
            📅 Plano de 7 Dias
          </h2>
          <div className="flex gap-3 mb-4 text-sm text-muted-foreground px-1">
            <span className="glass-card px-3 py-1.5 rounded-full">
              📍 Dia {recommendedDay}
            </span>
            <span className="glass-card px-3 py-1.5 rounded-full">
              ✔ {completedDays.length}/7 concluídos
            </span>
          </div>
          <div className="space-y-3">
            {daysContent.map((day) => (
              <DayCard
                key={day.day}
                day={day.day}
                title={day.title}
                emoji={day.emoji}
                isCompleted={completedDays.includes(day.day)}
                isRecommended={recommendedDay === day.day}
                onClick={() => handleDayClick(day.day)}
              />
            ))}
            
            {/* Bonus Step */}
            <button
              onClick={() => setCurrentScreen('bonus')}
              className="w-full glass-card p-4 flex items-center gap-4 text-left transition-all duration-200 hover:bg-card/60 active:scale-[0.98]"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/30 to-orange-600/30 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🎁</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-foreground font-medium">
                  PASSO BÔNUS
                </h3>
                <p className="text-sm text-muted-foreground truncate">
                  Fechar o assunto para dormir em paz
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            </button>
          </div>
        </section>
      </div>

      <HowItWorksModal 
        isOpen={showHowItWorks}
        onClose={() => setShowHowItWorks(false)}
      />
    </div>
  );
};

export default Dashboard;
