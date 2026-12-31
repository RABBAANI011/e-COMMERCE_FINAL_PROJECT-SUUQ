export default function Field({ id, label, error, as: Tag = 'input', ...rest }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium">{label}</label>
      <Tag id={id} name={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={`field ${error ? 'border-accent' : ''}`} {...rest} />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-accent">{error}</p>}
    </div>
  );
}
