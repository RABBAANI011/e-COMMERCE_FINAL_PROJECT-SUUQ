const Stars = () => '★★★★★';
export default function Rating({ value }) {
  if (!value) return <span className="text-sm text-stone-600">New</span>;
  return (
    <span className="inline-flex items-center gap-1.5 text-sm" role="img" aria-label={`Rated ${value} out of 5`}>
      <span className="relative text-stone-300">
        <Stars />
        <span className="absolute inset-0 overflow-hidden text-accent" style={{ width: `${value * 20}%` }}><Stars /></span>
      </span>
      <span className="text-stone-600">{value.toFixed(1)}</span>
    </span>
  );
}
