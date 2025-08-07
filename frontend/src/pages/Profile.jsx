import React, { useEffect, useState } from "react";
import { getAllTrades } from "../api/api";
import TradeList from "../components/TradeList";
import TradeFilter from "../components/TradeFilter";

export default function Profile() {
  const [trades, setTrades] = useState([]);

  const fetchTrades = () => {
    getAllTrades().then(res => setTrades(res.data)).catch(err => console.error(err));
  };

  useEffect(() => {
    fetchTrades();
  }, []);

  return (
    <div className="container mt-4">
      <h2>My Trade History</h2>
      <TradeFilter onFiltered={setTrades} />
      <TradeList trades={trades} />
    </div>
  );
}
