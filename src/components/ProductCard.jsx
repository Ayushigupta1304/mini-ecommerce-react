import { memo, useState } from "react";
import { useCartDispatch } from "../context/CartContext";
import Modal from "./Modal";

function ProductCard({ product }) {
  if (!product) return null;

  const dispatch = useCartDispatch();
  const inStock = product.stock > 0;
  const [open, setOpen] = useState(false);

  const img = product.thumbnail || (product.images && product.images[0]);

  return (
    <>
      <div className="card">
        {img && (
          <img
            src={img}
            alt={product.title}
            className="card-image"
            onClick={() => setOpen(true)}
          />
        )}

        <h4 onClick={() => setOpen(true)} style={{ cursor: "pointer" }}>{product.title}</h4>

        <p className="price">₹{product.price}</p>
        <p>{product.category}</p>
        <p>{inStock ? "In Stock" : "Out of Stock"}</p>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            disabled={!inStock}
            onClick={() => dispatch({ type: "ADD", product })}
          >
            Add to Cart
          </button>

          <button onClick={() => setOpen(true)} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.06)", color: "var(--muted)", padding: "8px 10px", borderRadius: 8 }}>
            View
          </button>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={product.title}>
        <div style={{ display: "flex", gap: 16 }}>
          {img && <img src={img} alt="" style={{ width: 220, borderRadius: 8 }} />}
          <div>
            <p style={{ color: "var(--muted)" }}>{product.description}</p>
            <p className="price">₹{product.price}</p>
            <p>Category: {product.category}</p>
            <p>{inStock ? `In stock: ${product.stock}` : "Out of stock"}</p>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default memo(ProductCard);
