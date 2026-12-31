import { money } from '../lib/format';
export default function Totals({ subtotal, delivery, total }) {
  return (
    <dl className="space-y-3">
      <div className="flex justify-between text-stone-600"><dt>Subtotal</dt><dd data-testid="subtotal">{money(subtotal)}</dd></div>
      <div className="flex justify-between text-stone-600"><dt>Delivery fee</dt><dd data-testid="delivery">{delivery ? money(delivery) : 'Free'}</dd></div>
      <div className="flex justify-between border-t border-stone-200 pt-4 text-xl font-bold"><dt>Total</dt><dd data-testid="total">{money(total)}</dd></div>
    </dl>
  );
}
