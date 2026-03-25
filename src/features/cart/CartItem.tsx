import { memo, useCallback } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "./useCart";
import { formatPrice } from "@/utils/helpers";
import type { CartItem as CartItemType } from "@/types";

interface CartItemProps {
  item: CartItemType;
}

const CartItem = memo(({ item }: CartItemProps) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrement = useCallback(() => {
    updateQuantity(item.id, item.quantity + 1);
  }, [item.id, item.quantity, updateQuantity]);

  const handleDecrement = useCallback(() => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  }, [item.id, item.quantity, updateQuantity]);

  const handleRemove = useCallback(() => {
    removeFromCart(item.id);
  }, [item.id, removeFromCart]);

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
      <img
        src={item.thumbnail}
        alt={item.title}
        loading="lazy"
        width="80"
        height="80"
        className="w-20 h-20 object-cover rounded"
      />

      <div className="flex-1">
        <h3 className="font-semibold text-gray-900">{item.title}</h3>
        <p className="text-sm text-gray-600">{formatPrice(item.price)}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleDecrement}
          disabled={item.quantity <= 1}
          className="p-1 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="w-8 text-center font-medium">{item.quantity}</span>
        <button
          onClick={handleIncrement}
          className="p-1 rounded hover:bg-gray-100 transition"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="text-right min-w-[80px]">
        <p className="font-semibold text-gray-900">
          {formatPrice(item.price * item.quantity)}
        </p>
      </div>

      <button
        onClick={handleRemove}
        className="p-2 text-red-600 hover:bg-red-50 rounded transition"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
});

CartItem.displayName = "CartItem";

export default CartItem;
