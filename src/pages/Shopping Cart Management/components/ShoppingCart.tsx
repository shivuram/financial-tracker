const ShoppingCart = ({ cart, updateQuantity, deleteProduct }) => {
  //   if (cart.length === 0) {
  //     return <p>Cart is empty. Please add products in to the cart</p>;
  //   }

  return (
    <div>
      <div className="list">
        <h2>Shopping Cart</h2>

        {cart.length != 0 ? (
          cart.map((product) => {
            return (
              <div className="list-card" key={product.id}>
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
                <button onClick={() => deleteProduct(product)}>Delete</button>
              </div>
            );
          })
        ) : (
          <p>Cart is empty. Please add products in to the cart</p>
        )}

        {/* {cart.map((product) => {
          return (
            <div className="list-card" key={product.id}>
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
              <button onClick={() => deleteProduct(product)}>Delete</button>
            </div>
          );
        })} */}
      </div>
    </div>
  );
};

export default ShoppingCart;
