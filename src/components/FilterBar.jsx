export default function FilterBar({ label, options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={o.id === value} onClick={() => onChange(o.id)}
          className={`min-h-11 rounded-full px-4 font-medium transition ${o.id === value ? 'bg-accent text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}>
          {o.label} ({o.count})
        </button>
      ))}
    </div>
  );
}
