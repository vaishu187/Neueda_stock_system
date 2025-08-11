import React, { useState, useEffect } from "react";
import { placeTrade } from "../api/api";

export default function TradeForm({ onTradePlaced, prefillTicker, prefillPrice }) {
  const [formData, setFormData] = useState({
    stockTicker: "",
    price: "",
    volume: "",
    buyOrSell: "BUY",
    statusCode: "PENDING",
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      stockTicker: prefillTicker || "",
      price: prefillPrice || "",
    }));
  }, [prefillTicker, prefillPrice]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await placeTrade({
        ...formData,
        price: parseFloat(formData.price),
        volume: parseInt(formData.volume, 10),
      });
      alert("Trade placed successfully!");
      onTradePlaced();
      setFormData({
        stockTicker: "",
        price: "",
        volume: "",
        buyOrSell: "BUY",
        statusCode: "PENDING",
      });
    } catch (err) {
      console.error(err);
      alert("Error placing trade");
    }
  };

  return (
    <form className="row g-3 text-white" onSubmit={handleSubmit}>
      <div className="col-md-4">
        <input
          className="form-control bg-white text-dark"
          name="stockTicker"
          placeholder="Stock Ticker"
          value={formData.stockTicker}
          onChange={handleChange}
          required
          readOnly={!!prefillTicker} // read-only if coming from Home
        />
      </div>
      <div className="col-md-3">
        <input
          className="form-control bg-white text-dark"
          name="price"
          type="number"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
          readOnly={!!prefillPrice} // read-only if coming from Home
        />
      </div>
      <div className="col-md-3">
        <input
          className="form-control bg-white text-dark"
          name="volume"
          type="number"
          placeholder="Volume"
          value={formData.volume}
          onChange={handleChange}
          required
        />
      </div>
      <div className="col-md-2">
        <select
          className="form-select bg-white text-dark"
          name="buyOrSell"
          value={formData.buyOrSell}
          onChange={handleChange}
        >
          <option value="BUY">BUY</option>
          <option value="SELL">SELL</option>
        </select>
      </div>
      <div className="col-12 d-flex justify-content-center">
        <button className="btn btn-primary px-5" type="submit">
          Place Trade
        </button>
      </div>
    </form>
  );
}
