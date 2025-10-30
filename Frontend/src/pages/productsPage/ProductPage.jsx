import { useEffect, useState } from "react";
import axios from "axios";
import ProductList from "../../components/ProductList";
import styles from "./product.module.css";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState(()=>{
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });


  useEffect(() => {
    async function loadProducts() {
      try {
        console.log("getting token");
        const token = localStorage.getItem("jwt");
        console.log("token", token);
        console.log("fetching products");
        const res = await axios.get("http://localhost:4000/products", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log("response recieved", res)
        const products = res.data;
        setProducts(products);
        console.log(products);
      } catch (error) {
        console.log(error);
      }
    }
    loadProducts(); 
  }, []);
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
    alert("Added to cart");
  };
  useEffect(()=>{
    console.log(cart)
  }, [cart])
  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };
  const handleShowCart = () => {
    setShowCart((prev) => !prev);
  };
  const handleLogout = () => {
    localStorage.removeItem("jwt");
    window.location.href =  "/login";
  };
  return (
    <main className={styles.main}>
      <div className={styles.logout} onClick={handleLogout}>
        Logout
      </div>
      <div className={styles.cartIcon} onClick={handleShowCart}>
        cart
      </div>
      {showCart && (
        <div className={styles.cart}>
          {cart.length > 0 ? (
            <div className={styles.cartItem}>
              {cart.map((item) => (
                <div key={item.id} className={styles.item}>
                  <span>{item.name}</span> <span>{item.price}</span>{" "}
                  <span
                    onClick={() => handleRemoveFromCart(item.id)}
                    className={styles.delete}
                  >
                    -
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p>No items yet</p>
          )}
        </div>
      )}

      <h1>Our Products</h1>
      <ProductList products={products} onAddToCart={handleAddToCart} />
    </main>
  );
}
