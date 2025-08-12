import React, { useState } from "react";

export default function TradeList({ trades, onSell }) {
  const [selectedTrade, setSelectedTrade] = useState(null);
  const [sellPrice, setSellPrice] = useState(null);

  const handleSellClick = (trade) => {
    const randomPrice = (
      Math.random() * (trade.price * 1.2 - trade.price * 0.8) +
      trade.price * 0.8
    ).toFixed(2);
    setSelectedTrade(trade);
    setSellPrice(randomPrice);
  };

  const confirmSell = () => {
    if (selectedTrade && sellPrice) {
      // ✅ Pass only trade.id
      onSell(selectedTrade.id, parseFloat(sellPrice));
      setSelectedTrade(null);
      setSellPrice(null);
    }
  };

  const cancelSell = () => {
    setSelectedTrade(null);
    setSellPrice(null);
  };

  return (
    <>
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
            <th>Action</th>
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
              <td>
                {trade.buyOrSell === "BUY" && (
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => handleSellClick(trade)}
                  >
                    Sell
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedTrade && (
        <div
          className="modal show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Sell</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={cancelSell}
                ></button>
              </div>
              <div className="modal-body">
                <p>
                  Current random price for{" "}
                  <strong>{selectedTrade.stockTicker}</strong> is{" "}
                  <strong>₹{sellPrice}</strong>.
                </p>
                <p>Do you want to sell?</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={cancelSell}>
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={confirmSell}>
                  Confirm Sell
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
