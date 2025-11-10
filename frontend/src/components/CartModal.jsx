import React, { useMemo } from 'react';
import { useCartStore } from '../store/useCartStore';

export default function CartModal() {
  const { items, removeFromCart } = useCartStore();

  const total = useMemo(() => {
    return items.reduce((sum, it) => sum + Number(it.price) * Number(it.qty), 0);
  }, [items]);

  return (
    <dialog id="cart_modal" className="modal">
      <div className="modal-box max-w-2xl">
        <h3 className="font-bold text-lg mb-4">Your Cart</h3>

        {items.length === 0 ? (
          <div className="text-center py-10 text-base-content/70">Your cart is empty.</div>
        ) : (
          <div className="space-y-3 max-h-[50vh] overflow-auto pr-1">
            {items.map((it) => (
              <div key={it.product_id} className="flex items-center justify-between bg-base-200 rounded p-3">
                <div className="flex items-center gap-3">
                  <img src={it.image} alt={it.name} className="w-14 h-14 object-cover rounded" />
                  <div>
                    <div className="font-medium">{it.name}</div>
                    <div className="text-sm opacity-70">Qty: {it.qty}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="font-semibold">${(Number(it.price) * Number(it.qty)).toFixed(2)}</div>
                  <button className="btn btn-sm" onClick={() => removeFromCart(it.product_id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <div className="text-lg">Subtotal</div>
          <div className="text-xl font-bold">${total.toFixed(2)}</div>
        </div>

        <div className="modal-action">
          <form method="dialog">
            <button className="btn">Close</button>
          </form>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
}
