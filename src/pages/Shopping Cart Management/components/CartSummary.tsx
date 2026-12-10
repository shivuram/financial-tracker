import { useMemo } from "react";
import "../../../styles/form.css";

const CartSummary = ({ cart, clearCart }) => {
  console.log("cart", cart);

  const { totalItems, uniqueProducts, subTotal } = useMemo(() => {
    const totalItems = cart.reduce((acc, currentval) => {
      return acc + currentval.quantity;
    }, 0);

    const subTotal = cart.reduce((acc, currentval) => {
      return acc + currentval.quantity * currentval.price;
    }, 0);

    return {
      totalItems: totalItems,
      uniqueProducts: cart.length,
      subTotal: subTotal,
    };
  }, [cart]);

  return (
    <div className="cart-summary">
      <h2>Shopping Cart Summary</h2>

      <div className="cart-summary-details">
        <p>
          <span>Total Items</span>
          <strong>{totalItems}</strong>
        </p>
        <p>
          <span>Unique Products</span>
          <strong>{uniqueProducts}</strong>
        </p>
        <p>
          <span>Subtotal</span>
          <strong>₹{subTotal}</strong>
        </p>
      </div>

      <div className="cart-summary-total">
        <p>
          <span>Total Amount</span>
          <strong>₹{subTotal}</strong>
        </p>
        <button onClick={() => clearCart()}>Clear Cart</button>
      </div>
    </div>
  );
};

export default CartSummary;
