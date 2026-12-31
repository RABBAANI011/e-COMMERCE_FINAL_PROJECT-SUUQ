import Icon from './Icon';
export default function EmptyState({ icon, title, text, children }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center">
      <span className="grid size-20 place-items-center rounded-full bg-accent-soft text-accent"><Icon name={icon} className="size-9" /></span>
      <h2 className="mt-6 text-2xl font-bold">{title}</h2>
      <p className="mb-7 mt-2 text-stone-600">{text}</p>
      {children}
    </div>
  );
}
