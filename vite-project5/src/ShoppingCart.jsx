import { useState } from "react";

const ShoppingCart = () => {
  const [products, setProducts] = useState([]);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");

  const handleAddToCart = () => {
    if (productName.trim() !== "" && productPrice.trim() !== "") {
      const newProduct = {
        id: crypto.randomUUID,
        name: productName,
        price: parseFloat(productPrice),
        quantity: 1,
      };
      setProducts([...products, newProduct]);
      setProductName("");
      setProductPrice("");
    }
  };

  const handleIncrease = (id) => {
    setProducts(
      products.map((product) =>
        product.id === id
          ? { ...product, quantity: product.quantity + 1 }
          : product,
      ),
    );
  };

  const handleDecrease = (id) => {
    setProducts(
      products.map((product) =>
        product.id === id && product.quantity > 1
          ? { ...product, quantity: product.quantity - 1 }
          : product,
      ),
    );
  };

  const handleRemove = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  const totalPrice = products.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  return (
    <div>
      <div>
        <h1>Simple Shopping Cart</h1>
        <h4>Add a product</h4>
        <input
          type="text"
          onChange={(e) => setProductName(e.target.value)}
          value={productName}
        />
        <input
          type="text"
          onChange={(e) => setProductPrice(e.target.value)}
          value={productPrice}
        />
        <button onClick={handleAddToCart}>Add to cart</button>
      </div>
      {products.length > 0 ? (
        <div>
          <h2>Products in cart</h2>
          <ul>
            {products.map((product) => (
              <li key={product.id}>
                {product.name} - ${product.price.toFixed(2)}
                <div>
                  Quantity:
                  <button onClick={() => handleDecrease(product.id)}>-</button>
                  {product.quantity}
                  <button onClick={() => handleIncrease(product.id)}>+</button>
                </div>
                <button onClick={() => handleRemove(product.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <h4>Total price: ${totalPrice.toFixed(2)} </h4>
        </div>
      ) : (
        <p>The cart is empty!</p>
      )}
    </div>
  );
};

export default ShoppingCart;
