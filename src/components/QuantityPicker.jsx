import Icon from './Icon';
export default function QuantityPicker({ value, max, onChange, label }) {
  const btn = 'grid size-11 place-items-center rounded-full transition enabled:hover:bg-white enabled:hover:shadow-soft disabled:cursor-not-allowed disabled:text-stone-300';
  return (
    <div role="group" aria-label={label} className="inline-flex items-center rounded-full bg-stone-100 p-0.5">
      <button type="button" className={btn} disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label="Decrease quantity"><Icon name="minus" className="size-4" /></button>
      <span className="w-9 text-center font-semibold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className={btn} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label="Increase quantity"><Icon name="plus" className="size-4" /></button>
    </div>
  );
}
