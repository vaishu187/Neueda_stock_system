// Home.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [tickers, setTickers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/tickers")
      .then((res) => setTickers(res.data))
      .catch((err) => console.error("Failed to fetch tickers", err));
  }, []);

  const handleBuy = (ticker, price) => {
    navigate(`/trades?ticker=${ticker}&price=${price}`);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Available Tickers</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Company Name</th>
            <th>Current Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tickers.map((ticker) => (
            <tr key={ticker.id}>
              <td>{ticker.symbol}</td>
              <td>{ticker.companyName}</td>
              <td>{ticker.price}</td>
              <td>
                <button
                  className="btn btn-primary"
                  onClick={() => handleBuy(ticker.symbol, ticker.price)}
                >
                  Buy
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
