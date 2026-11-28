import { useEffect, useRef, useState } from 'react';
import { useDialogController } from '../../hooks/useDialogController';
import { useDialogs } from '../../contexts/DialogsContext';
import { useLang } from '../../i18n/LangContext';
import { useSoundDesign } from '../../contexts/SoundContext';

const COMMANDS: Record<string, () => string> = {
  help: () => 'Comandos disponibles: bio, exp, awards, stack, qa, projects, contact, ai, clear, date, whoami, exit',
  bio: () =>
    'Lain Sthid Ramirez Rueda | Aprendiz de Tecnología en Análisis y Desarrollo de Software (SENA), con enfoque en QA y testing de software. Disponible para contrato de aprendizaje desde ya. Frontend con React y TypeScript, IA aplicada con Python y elicitación de requisitos.',
  exp: () =>
    'Experiencia:\n• Desarrollador Web (Aprendiz) — SENA, Congreso Virtual de Redes de Conocimiento 2026 (jul 2026 – actualidad)\n• Desarrollador de Software — URSA Consultores, app.ursaconsultores.com (actualidad)\n• Colaborador en Desarrollo Web — FincaHouse (actualidad)',
  awards: () =>
    'Reconocimientos (SENA · Coordinación de Virtualización, 2026):\n• Destacada participación como desarrollador del sitio web oficial del Congreso Virtual de Redes de Conocimiento 2026\n• Destacado desempeño durante el proceso de formación en ADSO',
  stack: () =>
    'Frontend: React, TypeScript, TanStack Start, Astro, HTML, CSS, Tailwind\nBackend: Python, Flask, Supabase, Docker\nIA: integración de LLMs (Groq API), Claude, Gemini, Prompt Engineering\nQA & Testing: unitarias, integración, E2E, funcionales, regresión, humo, UAT; pytest, Vitest, CI/CD con GitHub Actions\nMetodologías: Scrum, Kanban, GitHub Projects\nHerramientas: Git/GitHub, Vercel, Render',
  qa: () =>
    'QA & Testing — cómo aseguro la calidad:\n• Niveles de prueba: unitarias, de integración y E2E (pytest, Vitest + Testing Library)\n• Pruebas funcionales, de regresión y de humo antes de cada despliegue\n• Pruebas de aceptación de usuario (UAT) con quien usará el producto\n• Diseño de casos de prueba y reporte de bugs\n• CI/CD con GitHub Actions\n• Pruebas de accesibilidad (WCAG) y rendimiento (Lighthouse)\n• Automatización de tareas repetitivas (RPA y flujos de trabajo)',
  projects: () =>
    '1. Congreso SENA 2026 (sitio oficial, seleccionado por convocatoria · reconocido por el SENA)\n2. ProAssist (asistente de IA bilingüe sobre Groq API)\n3. APPFOCUS (gestor de productividad Deep Work)\n4. URSA Consultores (plataforma de verificación de antecedentes · app.ursaconsultores.com)\n5. Este portafolio (Astro + React + TypeScript, PWA)',
  contact: () => 'WhatsApp: +57 3209735859\nEmail: lainramirez18@gmail.com\nLinkedIn: lain-sthid-ramirez-rueda\nGitHub: Lain-Sthid-Ramirez-Rueda',
  ai: () => '🤖 Para conversar con IA de verdad, prueba la demo de ProAssist en la sección Proyectos.',
  date: () => `Fecha actual: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
  whoami: () => 'visitor@lsrr-portfolio-guest',
};

interface Line {
  id: number;
  kind: 'cmd' | 'response';
  text: string;
}

export function AITerminalDialog() {
  const { state, close } = useDialogs();
  const isOpen = state.name === 'terminal';
  const dialogRef = useDialogController(isOpen, close);
  const { t } = useLang();
  const { enabled, sounds } = useSoundDesign();

  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState('');
  const idRef = useRef(0);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [lines]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const appendLine = (kind: Line['kind'], text: string) => {
    setLines((prev) => [...prev, { id: ++idRef.current, kind, text }]);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const val = input.trim().toLowerCase();
    if (!val) return;
    setInput('');

    if (val === 'clear') {
      setLines([]);
      return;
    }
    if (val === 'exit') {
      close();
      return;
    }

    appendLine('cmd', val);
    const handler = COMMANDS[val];
    appendLine('response', handler ? handler() : `Comando no reconocido: "${val}". Escribe "help" para ver la lista de comandos.`);
  };

  return (
    <dialog
      id="terminal-dialog"
      className="terminal-dialog"
      aria-labelledby="terminal-dialog-title"
      aria-modal="true"
      ref={dialogRef}
    >
      <div className="terminal-window">
        <div className="terminal-header">
          <div className="terminal-controls">
            <button className="control close-dot" id="terminal-dialog-close" aria-label="Cerrar terminal" onClick={close} />
            <span className="control minimize-dot" />
            <span className="control maximize-dot" />
          </div>
          <h3 id="terminal-dialog-title" className="terminal-title">
            {t('terminal.title')}
          </h3>
        </div>
        <div className="terminal-body" id="terminal-body">
          <div className="terminal-output" id="terminal-output" ref={outputRef}>
            <div className="terminal-line banner">
              <span className="prompt-user">system@lsrr-agent</span>:<span className="prompt-path">~</span>$ init --interactive
            </div>
            <div className="terminal-line welcome">{t('terminal.welcome')}</div>
            {lines.map((line) =>
              line.kind === 'cmd' ? (
                <div className="terminal-line" key={line.id}>
                  <span className="prompt-user">visitor@lsrr-agent</span>:<span className="prompt-path">~</span>
                  $&nbsp;<span className="prompt-cmd">{line.text}</span>
                </div>
              ) : (
                <div className="terminal-line response" style={{ color: '#7ee787' }} key={line.id}>
                  {line.text.split('\n').map((part, i) => (
                    <span key={i}>
                      {i > 0 && <br />}
                      {part}
                    </span>
                  ))}
                </div>
              ),
            )}
          </div>
          <form id="terminal-form" className="terminal-input-row" autoComplete="off" onSubmit={onSubmit}>
            <span className="prompt-user">visitor@lsrr-agent</span>:<span className="prompt-path">~</span>
            &nbsp;
            <input
              type="text"
              id="terminal-input"
              className="terminal-input"
              aria-label={t('terminal.prompt_label')}
              placeholder="type help..."
              value={input}
              ref={inputRef}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={() => {
                if (enabled) sounds.terminal();
              }}
            />
          </form>
        </div>
      </div>
    </dialog>
  );
}
