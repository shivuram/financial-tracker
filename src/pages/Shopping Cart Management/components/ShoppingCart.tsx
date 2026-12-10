import "../../../styles/form.css";

const ShoppingCart = ({ cart, updateQuantity, deleteProduct }) => {
  return (
    <div className="shopping-cart">
      <div className="list">
        <h2>Shopping Cart</h2>

        {cart.length !== 0 ? (
          cart.map((product) => {
            return (
              <div className="list-card cart-item-card" key={product.id}>
                <div className="cart-item-details">
                  <strong>{product.product}</strong>
                  <span>${product.price}</span>
                  <span>Stock: {product.stock}</span>
                </div>

                <div className="cart-quantity">
                  <button
                    onClick={() => updateQuantity(product, "increment")}
                    disabled={product.quantity === product.stock}
                    aria-label={`Increase ${product.product} quantity`}
                  >
                    +
                  </button>
                  <strong>{product.quantity}</strong>
                  <button
                    onClick={() => updateQuantity(product, "decrement")}
                    aria-label={`Decrease ${product.product} quantity`}
                  >
                    -
                  </button>
                </div>

                <button
                  className="cart-delete-button"
                  onClick={() => deleteProduct(product)}
                >
                  Delete
                </button>
              </div>
            );
          })
        ) : (
          <p className="cart-empty">
            Your cart is empty. Add products from the catalogue to get started.
          </p>
        )}
      </div>
    </div>
  );
};

export default ShoppingCart;
