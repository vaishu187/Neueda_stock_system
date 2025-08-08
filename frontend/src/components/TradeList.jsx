import React from "react";

export default function TradeList({ trades }) {
  return (
    <table className="table table-striped table-hover">
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>Stock</th>
          <th>Ticker Price</th>
          <th>Volume</th>
          <th>Total Value</th>
          <th>Type</th>
          <th>Status</th>
          <th>Timestamp</th>
        </tr>
      </thead>
      <tbody>
        {trades.map((trade) => (
          <tr key={trade.id}>
            <td>{trade.id}</td>
            <td>{trade.stockTicker}</td>
            <td>₹{trade.price}</td>
            <td>{trade.volume}</td>
            <td>₹{(trade.price * trade.volume).toFixed(2)}</td>
            <td
              className={
                trade.buyOrSell === "BUY" ? "text-success" : "text-danger"
              }
            >
              {trade.buyOrSell}
            </td>
            <td>{trade.statusCode}</td>
            <td>{new Date(trade.timestamp).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
