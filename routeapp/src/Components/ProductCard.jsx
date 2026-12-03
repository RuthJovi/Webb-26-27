
function ProductCard({ product, addToCart }) {

  return (
    <div className='product-card'>

      <h3>{product.name}</h3>

      <p>Product ID: {product.id}</p>

      <p>Category: {product.category}</p>

      <p>Price: ${product.price}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

    </div>
  )
}

export default ProductCard
