import { useState } from "react";
import "../../styles/form.css";
import ShoppingCart from "./components/ShoppingCart";
import CartSummary from "./components/CartSummary";

type Products = {
  id: string;
  product: string;
  category: string;
  price: number;
  stock: number;
};

type CartItem = Products & { quantity: number };

const initialData = [
  {
    id: "P101",
    product: "Wireless Mouse",
    category: "Electronics",
    price: 799,
    stock: 5,
  },
  {
    id: "P102",
    product: "Mechanical Keyboard",
    category: "Electronics",
    price: 2499,
    stock: 3,
  },
  {
    id: "P103",
    product: "USB-C Hub",
    category: "Electronics",
    price: 1499,
    stock: 4,
  },
  {
    id: "P104",
    product: "Laptop Stand",
    category: "Accessories",
    price: 999,
    stock: 6,
  },
  {
    id: "P105",
    product: "Notebook",
    category: "Stationery",
    price: 120,
    stock: 10,
  },
  {
    id: "P106",
    product: "Water Bottle",
    category: "Accessories",
    price: 499,
    stock: 2,
  },
  {
    id: "P107",
    product: "Desk Lamp",
    category: "Accessories",
    price: 899,
    stock: 3,
  },
  {
    id: "P108",
    product: "Pen Set",
    category: "Stationery",
    price: 199,
    stock: 8,
  },
];

const ShoppingCartManagement = () => {
  const [products] = useState<Products[]>(initialData);
  const [cart, setCart] = useState<CartItem[]>([]);

  const updateQuantity = (product: Products, operator: string) => {
    setCart((prevCart) => {
      const matchingProduct = prevCart.find((item) => item.id === product.id);
      if (matchingProduct) {
        const updatedCart = prevCart.map((item) => {
          if (item.id === product.id) {
            if (operator === "increment") {
              return {
                ...item,
                quantity:
                  item.quantity !== product.stock
                    ? item.quantity + 1
                    : item.quantity,
              };
            } else {
              return {
                ...item,
                quantity:
                  item.quantity !== 1 ? item.quantity - 1 : item.quantity,
              };
            }
          } else {
            return item;
          }
        });
        return updatedCart;
      }
    });
  };

  const deleteProduct = (product: Products) => {
    setCart((prevCart) => {
      const filteredCart = prevCart.filter((item) => {
        if (item.id !== product.id) {
          return item;
        }
      });
      return filteredCart;
    });
  };

  const addToCart = (product: Products) => {
    setCart((prevCart) => {
      const cartItem = prevCart.find((item) => item.id === product.id);

      if (cartItem) {
        if (cartItem.quantity >= product.stock) {
          // Product is at maximum stock
          return prevCart;
        }

        // Increase quantity of the existing item
        const transformedCart = prevCart.map((item) => {
          if (item.id === product.id) {
            return {
              ...item,
              quantity: item.quantity + 1,
            };
          } else {
            return item;
          }
        });

        return transformedCart;
      }

      // Add a new cart item
      return [
        ...prevCart,
        {
          id: product.id,
          product: product.product,
          category: product.category,
          price: product.price,
          stock: product.stock,
          quantity: 1,
        },
      ];
    });
  };

  return (
    <>
      <div className="list product-catalogue">
        <h2>Shopping Cart Management</h2>
        {products.map((product) => {
          const cartItem = cart.find((item) => item.id === product.id);
          const availableStock = product.stock - (cartItem?.quantity ?? 0);

          return (
            <div className="list-card catalogue-card" key={product.id}>
              <div className="catalogue-details">
                <strong>{product.product}</strong>
                <span>{product.category}</span>
              </div>
              <p>${product.price}</p>
              <p className="catalogue-stock">
                Available Stock: <strong>{availableStock}</strong>
              </p>

              <button
                className="catalogue-add-button"
                onClick={() => addToCart(product)}
                disabled={availableStock === 0}
              >
                {availableStock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
          );
        })}
      </div>
      <ShoppingCart
        cart={cart}
        updateQuantity={updateQuantity}
        deleteProduct={deleteProduct}
      />
      <CartSummary cart={cart} clearCart={() => setCart([])} />
    </>
  );
};

export default ShoppingCartManagement;
