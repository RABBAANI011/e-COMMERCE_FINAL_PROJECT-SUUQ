// Work that is still waiting is highlighted; finished work is grey.
export default function Status({ children }) {
  const waiting = ['New', 'Preparing', 'Open'].includes(children);
  return <span className={`rounded-full px-3 py-1 text-sm font-semibold ${waiting ? 'bg-accent-soft text-accent-dark' : 'bg-stone-100 text-stone-700'}`}>{children}</span>;
}
