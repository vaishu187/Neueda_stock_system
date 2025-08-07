import React, { useEffect, useState } from "react";
import { getAllTrades } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [stocks, setStocks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllTrades().then(res => {
      const unique = {};
      res.data.forEach(t => {
        unique[t.stockTicker] = t.price; // latest price overwrite
      });
      const list = Object.entries(unique).map(([ticker, price]) => ({ ticker, price }));
      setStocks(list);
    }).catch(err => console.error(err));
  }, []);

  const handleBuy = (ticker) => {
    navigate(`/trades?ticker=${ticker}`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Available Stocks</h2>
      <div className="row">
        {stocks.map((stock, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{stock.ticker}</h5>
                <p className="card-text">Price: ₹{stock.price}</p>
                <button 
                  className="btn btn-success"
                  onClick={() => handleBuy(stock.ticker)}
                >
                  Buy
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
