import React from "react";

export default function TradeList({ trades }) {
  return (
    <table className="table table-striped table-hover">
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>Stock</th>
          <th>Price</th>
          <th>Volume</th>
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
            <td className={trade.buyOrSell === "BUY" ? "text-success" : "text-danger"}>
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
