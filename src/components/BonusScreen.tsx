import Header from '@/components/Header';
import ActionItemCard from '@/components/ActionItemCard';
import ChecklistItem from '@/components/ChecklistItem';
import { bonusContent } from '@/data/bonusContent';

interface BonusScreenProps {
  onBack: () => void;
  checkedItems: Record<string, boolean>;
  onCheckItem: (id: string) => void;
}

const BonusScreen = ({ onBack, checkedItems, onCheckItem }: BonusScreenProps) => {
  const allChecked = bonusContent.checklistItems.every(item => checkedItems[item.id]);

  return (
    <div className="min-h-screen pb-8">
      <Header 
        title={`${bonusContent.title} ${bonusContent.emoji}`}
        onBack={onBack}
      />

      <div className="container space-y-6 pt-6">
        {/* Objective */}
        <section className="glass-card p-5 space-y-2">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            🎯 Objetivo
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {bonusContent.objective}
          </p>
        </section>

        {/* Why it matters */}
        <section className="glass-card p-5 space-y-2">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            ❓ Por que isso importa
          </h2>
          <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
            {bonusContent.whyItMatters}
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
          {bonusContent.actions.map((action) => (
            <ActionItemCard
              key={action.id}
              emoji={action.emoji}
              title={action.title}
              details={action.details}
            />
          ))}
        </section>

        {/* Checklist */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 px-1">
            ☑️ Checklist
          </h2>
          {bonusContent.checklistItems.map((item) => (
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
            <p className="text-2xl mb-2">🕊️</p>
            <p className="text-foreground font-medium">Passo Bônus concluído!</p>
            <p className="text-sm text-muted-foreground mt-1">
              Agora você pode dormir em paz.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BonusScreen;
