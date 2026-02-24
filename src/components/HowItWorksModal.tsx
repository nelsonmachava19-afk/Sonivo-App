import Modal from './Modal';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const HowItWorksModal = ({ isOpen, onClose }: HowItWorksModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="ℹ️ Como Funciona">
      <div className="space-y-5">
        <div className="glass-card p-4">
          <p className="text-foreground leading-relaxed">
            O SONIVO vai te guiar por um plano inicial de 7 dias, com passos simples, para te ajudar a pegar no sono mais rápido, dormir profundamente e acordar com mais energia.
          </p>
        </div>

        <div className="glass-card p-4 space-y-3">
          <h3 className="font-semibold text-foreground">Como usar:</h3>
          <div className="space-y-2 text-muted-foreground text-sm">
            <p>• Faça as ações do dia e marque no checklist.</p>
            <p>• Se tiver dúvida, toque na ação para abrir a explicação.</p>
          </div>
        </div>

        <div className="glass-card p-4 space-y-3">
          <h3 className="font-semibold text-foreground">Explicação rápida:</h3>
          <div className="space-y-2 text-muted-foreground text-sm">
            <p>• No Dia 1, você faz somente os passos do Dia 1.</p>
            <p>• No Dia 2, Passos do Dia 1 + Passos do Dia 2.</p>
            <p>• No Dia 3, Passos do Dia 1 + Dia 2 + Dia 3</p>
            <p>• E assim por diante, até o Dia 7.</p>
          </div>
        </div>

        <div className="glass-card p-4">
          <p className="text-muted-foreground text-sm leading-relaxed">
            É esse conjunto de passos, repetidos todos os dias, que ensina o corpo a dormir bem e acordar melhor. No final dos 7 dias, você terá uma rotina completa, simples e fácil de manter.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center py-2">
          <span className="glass-card px-4 py-2 text-sm">📅 Um passo por dia</span>
          <span className="glass-card px-4 py-2 text-sm">💊 Sem remédios</span>
          <span className="glass-card px-4 py-2 text-sm">✅ Sem complicação</span>
        </div>
      </div>
    </Modal>
  );
};

export default HowItWorksModal;
