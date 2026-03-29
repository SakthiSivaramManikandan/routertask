import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
    finalPrice,
  } = useContext(CartContext);

  if (cart.length === 0)
    return <h2 className="p-6 text-xl font-bold">Your Cart is Empty</h2>;

  return (
    <div className="p-6">
      {cart.map((item) => (
        <div
          key={item.id}
          className="flex flex-col md:flex-row items-center justify-between border-b py-4"
        >
          <div className="flex-1">
            <h3 className="font-semibold">{item.title}</h3>
            <p>
              ${item.price} x {item.quantity} = ${item.price * item.quantity}
            </p>
          </div>
          <div className="flex items-center gap-2 mt-2 md:mt-0">
            <button
              onClick={() => decreaseQuantity(item.id)}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
            >
              -
            </button>
            <span>{item.quantity}</span>
            <button
              onClick={() => increaseQuantity(item.id)}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
            >
              +
            </button>
            <button
              onClick={() => removeFromCart(item.id)}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <div className="mt-6 text-right">
        <p className="text-lg font-semibold">Total: ${totalPrice.toFixed(2)}</p>
        <p className="text-xl font-bold text-indigo-700">
          Final Price (10% off): ${finalPrice.toFixed(2)}
        </p>
      </div>
    </div>
  );
}