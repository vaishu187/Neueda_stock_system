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
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchTrades();
  }, []);

  // ✅ Calculate summary: unique ticker + total volume
  const tickerSummary = trades.reduce((acc, trade) => {
    if (!acc[trade.stockTicker]) {
      acc[trade.stockTicker] = 0;
    }
    acc[trade.stockTicker] += trade.volume;
    return acc;
  }, {});

  const summaryRows = Object.entries(tickerSummary).map(([ticker, totalVolume]) => ({
    ticker,
    totalVolume,
  }));

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Place a Trade</h2>
      <TradeForm
        onTradePlaced={fetchTrades}
        prefillTicker={tickerFromHome}
        prefillPrice={priceFromHome}
      />
      <hr />

      {/* ✅ Summary Table */}
      <h3 className="mt-4">Ticker Volume Summary</h3>
      <table className="table table-bordered table-sm">
        <thead className="table-light">
          <tr>
            <th>Ticker</th>
            <th>Total Volume</th>
          </tr>
        </thead>
        <tbody>
          {summaryRows.map((row) => (
            <tr key={row.ticker}>
              <td>{row.ticker}</td>
              <td>{row.totalVolume}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="mt-4">Your Trades</h3>
      <TradeFilter onFiltered={setTrades} />
      <TradeList trades={trades} />
    </div>
  );
}

