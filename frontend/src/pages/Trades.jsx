import React, { useEffect, useState } from "react";
import { getAllTrades } from "../api/api";
import TradeForm from "../components/TradeForm";
import TradeList from "../components/TradeList";
import TradeFilter from "../components/TradeFilter";
import { useLocation } from "react-router-dom";

export default function Trades() {
  const [trades, setTrades] = useState([]);
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const tickerFromHome = query.get("ticker");
  const priceFromHome = query.get("price");

  const fetchTrades = () => {
    getAllTrades()
      .then((res) => setTrades(res.data))
      .catch((err) => console.error("fetchTrades error:", err));
  };

  useEffect(() => {
    fetchTrades();
  }, []);

  const handleSell = async (id, sellingPrice) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/trades/${id}/sell?sellingPrice=${sellingPrice}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Sell failed: ${response.statusText}`);
      }

      alert("Trade sold successfully!");
      fetchTrades();
    } catch (error) {
      console.error("Error selling trade:", error);
      alert(`Sell failed: ${error}`);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3 text-dark">Place a Trade</h2>

      <div
        className="card p-4 mb-4 shadow-sm border rounded bg-dark text-white"
        style={{ transition: "transform 0.2s ease" }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <TradeForm
          onTradePlaced={fetchTrades}
          prefillTicker={tickerFromHome}
          prefillPrice={priceFromHome}
          inputClassName="bg-white text-dark"
          buttonWrapperClassName="d-flex justify-content-center mt-3"
          buttonClassName="btn btn-success"
        />
      </div>

      <hr />

      <h3 className="mt-4">Your Trades</h3>
      <TradeFilter onFiltered={setTrades} />
      <TradeList trades={trades} onSell={handleSell} />
    </div>
  );
}
