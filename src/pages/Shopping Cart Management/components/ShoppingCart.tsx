const ShoppingCart = ({ cart }) => {
  return (
    <div>
      <div className="list">
        <h2>Shopping Cart</h2>
        {cart.map((product) => (
          <div className="list-card">
            <p>{product.product}</p>
            <p>${product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>
              <span>+</span>
              {product.quantity}
              <span>-</span>
            </p>
            <p>Quantity: Quantity Value x price = Total</p>
            <p>Total</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShoppingCart;
