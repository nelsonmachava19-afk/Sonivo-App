import { useState } from 'react';
import Header from '@/components/Header';
import ActionItemCard from '@/components/ActionItemCard';
import ChecklistItem from '@/components/ChecklistItem';
import { daysContent } from '@/data/daysContent';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface NightRoutineScreenProps {
  onBack: () => void;
}

const NightRoutineScreen = ({ onBack }: NightRoutineScreenProps) => {
  const day6 = daysContent.find(d => d.day === 6)!;
  const [checkedItems, setCheckedItems] = useLocalStorage<Record<string, boolean>>('sonivo-routine-checklist', {});

  const handleCheckItem = (id: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="min-h-screen pb-8">
      <Header 
        title="🌙 Rotina da Noite"
        subtitle="Ritual para dormir bem"
        onBack={onBack}
      />

      <div className="container space-y-6 pt-6">
        {/* Intro */}
        <div className="glass-card p-5 space-y-2">
          <h2 className="text-lg font-semibold text-foreground">
            {day6.objective}
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {day6.whyItMatters}
          </p>
        </div>

        {/* Routine Steps */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground px-1">
            Rotina guiada (sempre igual)
          </h2>
          <p className="text-sm text-muted-foreground px-1 mb-3">
            Toque em cada passo para ver detalhes
          </p>
          {day6.actions.map((action, index) => (
            <ActionItemCard
              key={action.id}
              emoji={`${index + 1}️⃣ ${action.emoji}`}
              title={action.title}
              details={action.details}
            />
          ))}
        </section>

        {/* Checklist */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground px-1">
            ☑️ Checklist da Noite
          </h2>
          {day6.checklistItems.map((item) => (
            <ChecklistItem
              key={`routine-${item.id}`}
              id={`routine-${item.id}`}
              emoji={item.emoji}
              label={item.label}
              isChecked={!!checkedItems[`routine-${item.id}`]}
              onChange={handleCheckItem}
            />
          ))}
        </section>
      </div>
    </div>
  );
};

export default NightRoutineScreen;
