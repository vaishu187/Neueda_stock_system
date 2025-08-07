import React, { useState } from "react";
import { getTradesByStatus } from "../api/api";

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

  return (
    <div>
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="PENDING">PENDING</option>
        <option value="FILLED">FILLED</option>
        <option value="REJECTED">REJECTED</option>
        <option value="COMPLETED">COMPLETED</option>
      </select>
      <button onClick={handleFilter}>Filter</button>
    </div>
  );
}
