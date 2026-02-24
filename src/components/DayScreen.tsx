import { useState } from 'react';
import Header from '@/components/Header';
import ActionItemCard from '@/components/ActionItemCard';
import ChecklistItem from '@/components/ChecklistItem';
import TimePickerModal from '@/components/TimePickerModal';
import { DayContent } from '@/data/daysContent';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface DayScreenProps {
  dayContent: DayContent;
  onBack: () => void;
  checkedItems: Record<string, boolean>;
  onCheckItem: (id: string) => void;
}

const DayScreen = ({ dayContent, onBack, checkedItems, onCheckItem }: DayScreenProps) => {
  const [showTimePicker, setShowTimePicker] = useState(false);

  const allChecked = dayContent.checklistItems.every(item => checkedItems[item.id]);

  return (
    <div className="min-h-screen pb-8">
      <Header 
        title={`Dia ${dayContent.day} – ${dayContent.title} ${dayContent.emoji}`}
        onBack={onBack}
      />

      <div className="container space-y-6 pt-6">
        {/* Objective */}
        <section className="glass-card p-5 space-y-2">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            🎯 Objetivo do dia
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {dayContent.objective}
          </p>
        </section>

        {/* Why it matters */}
        <section className="glass-card p-5 space-y-2">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            ❓ Por que isso importa
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {dayContent.whyItMatters}
          </p>
        </section>

        {/* Actions */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 px-1">
            ✅ Ações práticas
          </h2>
          <p className="text-sm text-muted-foreground px-1 mb-3">
            Toque em cada ação para ver como fazer
          </p>
          {dayContent.actions.map((action) => (
            <ActionItemCard
              key={action.id}
              emoji={action.emoji}
              title={action.title}
              details={action.details}
            />
          ))}
        </section>

        {/* Day 7 specific: Time picker button */}
        {dayContent.day === 7 && (
          <button
            onClick={() => setShowTimePicker(true)}
            className="w-full py-4 rounded-2xl font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.98] glow-box"
            style={{
              background: 'linear-gradient(135deg, hsl(270 60% 55%) 0%, hsl(270 50% 40%) 100%)'
            }}
          >
            🕘 Definir Horários
          </button>
        )}

        {/* Checklist */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 px-1">
            ☑️ Checklist
          </h2>
          {dayContent.checklistItems.map((item) => (
            <ChecklistItem
              key={item.id}
              id={item.id}
              emoji={item.emoji}
              label={item.label}
              isChecked={!!checkedItems[item.id]}
              onChange={onCheckItem}
            />
          ))}
        </section>

        {/* Completion message */}
        {allChecked && (
          <div className="glass-card p-5 text-center fade-in">
            <p className="text-2xl mb-2">🎉</p>
            <p className="text-foreground font-medium">Dia {dayContent.day} concluído!</p>
            <p className="text-sm text-muted-foreground mt-1">
              Continue assim. Seu corpo está aprendendo.
            </p>
          </div>
        )}
      </div>

      <TimePickerModal 
        isOpen={showTimePicker}
        onClose={() => setShowTimePicker(false)}
      />
    </div>
  );
};

export default DayScreen;
