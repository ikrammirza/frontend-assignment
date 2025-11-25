export async function getServerSideProps() {
  try {
    const res = await fetch("http://localhost:3000/api/products");
    if (!res.ok) throw new Error("Failed to fetch products");
    const json = await res.json();

    // ---- DATA TRANSFORMATION (MANDATORY) ----
    // Sorting products by rating (highest → lowest)
    const transformed = json.data.sort((a, b) => b.rating - a.rating);

    return {
      props: {
        success: json.success,
        products: transformed
      }
    };
  } catch (error) {
    return {
      props: {
        success: false,
        products: [],
        error: true
      }
    };
  }
}

export default function Home({ success, products, error }) {
  if (error) {
    return (
      <div style={{ padding: "20px", textAlign: "center", color: "red" }}>
        Failed to load products. Please try again later.
      </div>
    );
  }

  if (!success || products.length === 0) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        No products available.
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px" }}>
      <h1 style={{ fontSize: "30px", fontWeight: "bold", marginBottom: "20px" }}>
        Product List
      </h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "16px"
      }}>
        {products.map(product => (
          <div key={product.id} style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "16px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}>
            <h2 style={{ fontSize: "20px", fontWeight: "600" }}>
              {product.name}
            </h2>
            <p>₹{product.price}</p>
            <p style={{ color: "#666" }}>{product.category}</p>
            <p>Rating: ⭐ {product.rating}</p>

            {product.stock > 10 ? (
              <p style={{ color: "green" }}>In Stock ({product.stock})</p>
            ) : (
              <p style={{ color: "red" }}>Low Stock ({product.stock})</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
