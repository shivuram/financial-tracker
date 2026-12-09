const ShoppingCart = ({ cart, updateQuantity, deleteProduct }) => {
  return (
    <div>
      <div className="list">
        <h2>Shopping Cart</h2>
        {cart.map((product) => {
          return (
            <div className="list-card">
              <p>{product.product}</p>
              <p>${product.price}</p>
              <p>Stock: {product.stock}</p>
              <p>
                <button
                  onClick={() => updateQuantity(product, "increment")}
                  disabled={product.quantity === product.stock}
                >
                  +
                </button>
                {product.quantity}
                <button onClick={() => updateQuantity(product, "decrement")}>
                  -
                </button>
              </p>
              <p>Quantity: Quantity Value x price = Total</p>
              <p>Total</p>
              <button onClick={() => deleteProduct(product)}>Delete</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ShoppingCart;
