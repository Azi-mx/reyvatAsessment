import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/app/store";
import {
  addToCart as addToCartAction,
  removeFromCart as removeFromCartAction,
  updateQuantity as updateQuantityAction,
  clearCart as clearCartAction,
  selectCartItemCount,
  selectCartTotal,
} from "./cartSlice";
import type { CartItem } from "@/types";

export const useCart = () => {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.cart.items);

  const itemCount = useSelector(selectCartItemCount);
  const total = useSelector(selectCartTotal);

  const addToCart = (item: CartItem) => {
    dispatch(addToCartAction(item));
  };

  const removeFromCart = (id: number) => {
    dispatch(removeFromCartAction(id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    dispatch(updateQuantityAction({ id, quantity }));
  };

  const clearCart = () => {
    dispatch(clearCartAction());
  };

  return {
    items,
    itemCount,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };
};
