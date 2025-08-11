import React, { useState } from "react";
import { getTradesByStatus, getAllTrades } from "../api/api";

export default function TradeFilter({ onFiltered }) {
  const [status, setStatus] = useState("PENDING");

  const handleFilter = async () => {
    try {
      const res = await getTradesByStatus(status);
      onFiltered(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleShowAll = async () => {
    try {
      const res = await getAllTrades();
      onFiltered(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className="d-flex align-items-center gap-3 my-3 p-3"
      style={{
        backgroundColor: "#212529", // dark bg
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
      }}
    >
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="form-select"
        style={{ 
          width: "180px", 
          color: "#212529",   // dark text
          backgroundColor: "white",  // white background
          borderColor: "#ced4da",
        }}
      >
        <option value="PENDING">PENDING</option>
        <option value="FILLED">FILLED</option>
        <option value="REJECTED">REJECTED</option>
        <option value="COMPLETED">COMPLETED</option>
      </select>

      <button
        onClick={handleFilter}
        className="btn btn-primary"
        style={{ minWidth: "90px" }}
      >
        Filter
      </button>

      <button
        onClick={handleShowAll}
        className="btn btn-success"
        style={{ minWidth: "90px" }}
      >
        Show All
      </button>
    </div>
  );
}
