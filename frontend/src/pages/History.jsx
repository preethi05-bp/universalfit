
import { useState, useEffect } from "react";
import API from "../api/axios";

function History({ onBack }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = sessionStorage.getItem("token");

        const response = await API.get("recommendations/", {
          headers: {
            Authorization: `Token ${token}`,
          },
        });

        setHistory(response.data);
      } catch (error) {
        setMessage("Unable to load recommendation history.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const filteredHistory =
    selectedCategory === "all"
      ? history
      : history.filter(
          (item) => item.category === selectedCategory
        );

  const uniqueBrands = [
    ...new Set(
      filteredHistory.map((item) =>
        item.brand_name.toLowerCase()
      )
    ),
  ];

  const handleDelete = async (id) => {
    try {
      const token = sessionStorage.getItem("token");

      await API.delete("recommendations/", {
        data: { id },
        headers: {
          Authorization: `Token ${token}`,
        },
      });

      setHistory((prevHistory) =>
        prevHistory.filter((item) => item.id !== id)
      );

      setMessage("Recommendation deleted successfully!");
    } catch (error) {
      setMessage("Unable to delete recommendation.");
    }
  };

return (
  <div className="history-page">
      <nav className="history-nav">
  <h2 className="brand-logo">UniversalFit<span>.</span></h2>

  <button onClick={onBack} className="back-btn">
    ← Back to Dashboard
  </button>
</nav>

<header className="history-header">
  <p className="eyebrow">YOUR STYLE JOURNEY</p>
  <h1>Recommendation History.</h1>
  <p>Revisit your previous recommendations and discover your perfect fit across brands.</p>
</header>

      <section className="history-compare">

  <div className="section-title">
    <p className="eyebrow">EXPLORE YOUR FIT</p>
    <h2>Compare Brands</h2>
    <p>
      Compare the sizes recommended by different brands
      for your selected clothing category.
    </p>
  </div>

  <select
    className="form-select"
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
  >
    <option value="all">All Categories</option>
    <option value="tops">Tops</option>
    <option value="bottoms">Bottoms</option>
    <option value="dresses">Dresses</option>
    <option value="outerwear">Outerwear</option>
  </select>

  <p className="brand-count">
    Comparing {uniqueBrands.length} different brands.
  </p>

</section>
      {loading && <p>Loading history...</p>}

      {message && <p>{message}</p>}

      {!loading && history.length === 0 && (
        <p>No recommendations found.</p>
      )}

      {!loading && history.length > 0 && (
        <div>
          {filteredHistory.length === 0 ? (
            <p>No recommendations found for this category.</p>
          ) : (
            <>
              <h3>Brand Comparison</h3>

              <table className="history-table">
                <thead>
                  <tr>
                    <th>Brand</th>
                    <th>Product</th>
                    <th>Recommended Size</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredHistory.map((item) => (
                    <tr key={item.id}>
                      <td>{item.brand_name}</td>
                      <td>{item.product_name}</td>
                      <td>{item.recommended_size}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h3>Previous Recommendations</h3>

            <div className="history-grid">
  {filteredHistory.map((item) => (
    <div className="history-card" key={item.id}>
                  <h4>{item.product_name}</h4>
                    {item.product_url && (
  <p>
    Product Link:{" "}
    <a
      href={item.product_url}
      target="_blank"
      rel="noopener noreferrer"
    >
      View Product
    </a>
  </p>
)}
                  <p>Brand: {item.brand_name}</p>
                  <p>Category: {item.category}</p>
                  <p>Recommended Size: {item.recommended_size}</p>
                  <p>
                    Date: {new Date(item.created_at).toLocaleDateString()}
                  </p>
<button
  className="delete-btn"
  onClick={() => handleDelete(item.id)}
>
  Delete Recommendation
</button>
                 </div>
  ))}
</div>
            </>
          )}
             </div>
      )}

      <footer className="history-footer">
        <p>UNIVERSALFIT © 2026</p>
        <p>Fit better. Shop smarter.</p>
      </footer>

    </div>
  );
}

export default History;
