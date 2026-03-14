import React from "react";

export default function OrderCard({ product, price, quantity, onChange }) {
  return (
    <div className="order">
      <div>
        <h4>{product}</h4>
        <small>{"$" + price}</small>
      </div>

      <div className="order-quantity">
        <button
          className="order-button"
          style={{ backgroundColor: quantity === 0 ? "var(--grey-color)" : "var(--main-color)" }}
          disabled={quantity === 0}
          onClick={() => onChange(-1)}
        >
          -
        </button>

        <h4>{quantity}</h4>

        <button className="order-button" onClick={() => onChange(1)}>
          +
        </button>
      </div>
    </div>
  );
}