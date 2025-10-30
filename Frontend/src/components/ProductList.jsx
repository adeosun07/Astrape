import styles from "./product.module.css";

export default function ProductList({ products, onAddToCart }) {
  return (
    <div className={styles.container}>
      {products.map((product) => (
        <div key={product.id} className={styles.item}>
            {product.image && <img src={product.image} alt={product.name} />}
          <h2>{product.name}</h2>
          <p>{product.price}</p>

          {onAddToCart && (
            <button onClick={() => onAddToCart({id:product.id, name:product.name, price:product.price})}>Add to Cart</button>
          )}
        </div>
      ))}
    </div>
  );
}
