import { useState } from 'react';

export interface ChoiceOption {
  id: string;
  label: string;
  summary?: string;
}

interface SharedChoicePickerProps {
  storageKey: string;
  title: string;
  sharePrefix: string;
  options: ChoiceOption[];
}

export function SharedChoicePicker({ storageKey, title, sharePrefix, options }: SharedChoicePickerProps) {
  const [choice, setChoice] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved && options.some(o => o.id === saved) ? saved : '';
    } catch {
      return '';
    }
  });
  const [message, setMessage] = useState('');

  function select(id: string) {
    const next = choice === id ? '' : id;
    setChoice(next);
    try {
      if (next) localStorage.setItem(storageKey, next);
      else localStorage.removeItem(storageKey);
      setMessage(next ? 'Preferencia guardada solo en este navegador.' : 'Preferencia retirada.');
    } catch {
      setMessage('No se pudo guardar; puedes compartir tu preferencia ahora.');
    }
  }

  async function share() {
    const selected = options.find(o => o.id === choice);
    if (!selected) return;
    const text = `${sharePrefix}: ${selected.label}.${selected.summary ? ' ' + selected.summary : ''} Es una propuesta para decidir juntos; no modifica reservas ni presupuesto oficial.`;
    try {
      if (navigator.share) {
        await navigator.share({ text });
        setMessage('Preferencia compartida.');
      } else {
        await navigator.clipboard.writeText(text);
        setMessage('Preferencia copiada para compartir.');
      }
    } catch {
      setMessage('No se pudo compartir automáticamente. Puedes comentar tu opción elegida.');
    }
  }

  return (
    <div className="shared-picker" role="group" aria-label={title}>
      <p className="shared-picker-title"><strong>{title}</strong></p>
      <div className="destination-choices">
        {options.map(option => (
          <button
            key={option.id}
            type="button"
            aria-pressed={choice === option.id}
            onClick={() => select(option.id)}
          >
            {choice === option.id ? `${option.label} ✓` : option.label}
          </button>
        ))}
      </div>
      <div className="quick-actions">
        <button type="button" className="gallery-copy" disabled={!choice} onClick={share}>
          Compartir mi preferencia
        </button>
        {message && <span role="status" aria-live="polite">{message}</span>}
      </div>
      <small className="shared-picker-note">
        Se guarda solo en este navegador; no se sincroniza ni cambia reservas o presupuesto oficial.
      </small>
    </div>
  );
}
