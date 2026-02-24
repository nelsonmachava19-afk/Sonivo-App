import { useState } from 'react';
import Modal from './Modal';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface TimeSchedule {
  screenOff: string;
  sleep: string;
  wakeUp: string;
}

interface TimePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TimePickerModal = ({ isOpen, onClose }: TimePickerModalProps) => {
  const [schedule, setSchedule] = useLocalStorage<TimeSchedule>('sonivo-schedule', {
    screenOff: '21:00',
    sleep: '22:00',
    wakeUp: '06:00'
  });

  const [localSchedule, setLocalSchedule] = useState<TimeSchedule>(schedule);

  const handleSave = () => {
    setSchedule(localSchedule);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Definir Horários">
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="glass-card p-4">
            <label className="block text-sm text-muted-foreground mb-2">
              🕘 Vou desligar telas às:
            </label>
            <input
              type="time"
              value={localSchedule.screenOff}
              onChange={(e) => setLocalSchedule({ ...localSchedule, screenOff: e.target.value })}
              className="w-full bg-card/60 border border-border/30 rounded-xl px-4 py-3 text-foreground text-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="glass-card p-4">
            <label className="block text-sm text-muted-foreground mb-2">
              🌙 Vou dormir às:
            </label>
            <input
              type="time"
              value={localSchedule.sleep}
              onChange={(e) => setLocalSchedule({ ...localSchedule, sleep: e.target.value })}
              className="w-full bg-card/60 border border-border/30 rounded-xl px-4 py-3 text-foreground text-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="glass-card p-4">
            <label className="block text-sm text-muted-foreground mb-2">
              ☀️ Vou acordar às:
            </label>
            <input
              type="time"
              value={localSchedule.wakeUp}
              onChange={(e) => setLocalSchedule({ ...localSchedule, wakeUp: e.target.value })}
              className="w-full bg-card/60 border border-border/30 rounded-xl px-4 py-3 text-foreground text-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <p className="text-sm text-muted-foreground text-center">
          Esses horários devem ser mantidos todos os dias, sempre que possível.
        </p>

        <button
          onClick={handleSave}
          className="w-full py-4 rounded-2xl font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, hsl(270 60% 55%) 0%, hsl(270 50% 40%) 100%)'
          }}
        >
          👉 Salvar meu compromisso
        </button>
      </div>
    </Modal>
  );
};

export default TimePickerModal;
