import { useScrollProgress } from '../../hooks/useScrollProgress';

export function ScrollProgressBar() {
  const pct = useScrollProgress();

  return (
    <div
      className="scroll-progress"
      id="scroll-progress"
      aria-hidden="true"
      style={{ width: `${pct}%` }}
    />
  );
}
