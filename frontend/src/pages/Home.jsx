import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAllTickers, getAllTrades } from "../api/api";
import { Line } from "react-chartjs-2";
import CountUp from "react-countup";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Home() {
  const [tickers, setTickers] = useState([]);
  const [trades, setTrades] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllTickers()
      .then((res) => setTickers(res.data))
      .catch((err) => console.error("Failed to fetch tickers", err));

    getAllTrades()
      .then((res) => setTrades(res.data))
      .catch((err) => console.error("Failed to fetch trades", err));
  }, []);

  // Calculate cumulative investment over time and total investment
  const { chartData, chartOptions, totalInvestment } = useMemo(() => {
    // Sort trades by timestamp ascending
    const sortedTrades = [...trades].sort(
      (a, b) => new Date(a.timestamp) - new Date(b.timestamp)
    );

    let cumulative = 0;
    const dataPoints = [];

    sortedTrades.forEach((trade) => {
      if (
        !trade.buyOrSell ||
        !trade.price ||
        !trade.volume ||
        !trade.timestamp
      )
        return;

      const tradeValue = trade.price * trade.volume;
      const action = trade.buyOrSell.toUpperCase();

      if (action === "BUY") {
        cumulative += tradeValue;
      } else if (action === "SELL") {
        cumulative -= tradeValue;
      }

      const dateLabel = new Date(trade.timestamp).toLocaleDateString();
      dataPoints.push({ date: dateLabel, value: cumulative });
    });

    // Deduplicate dates, keep last value for each date
    const deduped = [];
    const seenDates = new Map();
    dataPoints.forEach(({ date, value }) => {
      seenDates.set(date, value);
    });
    Array.from(seenDates.entries())
      .sort((a, b) => new Date(a[0]) - new Date(b[0]))
      .forEach(([date, value]) => deduped.push({ date, value }));

    return {
      totalInvestment: cumulative,
      chartData: {
        labels: deduped.map((d) => d.date),
        datasets: [
          {
            label: "Total Investment Over Time",
            data: deduped.map((d) => d.value),
            fill: false,
            borderColor: "rgba(0, 123, 255, 0.7)",
            backgroundColor: "rgba(0, 123, 255, 0.4)",
            tension: 0.3,
            pointRadius: 4,
            pointHoverRadius: 6,
          },
        ],
      },
      chartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 1000, easing: "easeInOutQuad" },
        plugins: {
          legend: {
            labels: { color: "white", font: { size: 14 } },
          },
          title: {
            display: true,
            text: "Total Investment Over Time",
            color: "white",
            font: { size: 18, weight: "bold" },
          },
          tooltip: {
            callbacks: {
              label: (context) =>
                `₹ ${parseFloat(context.parsed.y).toLocaleString()}`,
            },
          },
        },
        scales: {
          x: {
            ticks: { color: "white", font: { size: 13 } },
            grid: { color: "rgba(255,255,255,0.1)" },
          },
          y: {
            ticks: { color: "white", font: { size: 13 } },
            grid: { color: "rgba(255,255,255,0.1)" },
          },
        },
      },
    };
  }, [trades]);

  const handleBuy = (ticker, price) => {
    navigate(`/trades?ticker=${ticker}&price=${price}`);
  };

  return (
    <div className="container mt-4">
      <div className="text-center mb-4 text-dark">
        <h1>Your Investment Dashboard</h1>
        <p className="text-muted">View you first-sight analysis and track your portfolio growth over time</p>
      </div>

      <div className="row mb-4">
        <div className="col-md-8">
          <div
            className="card p-3 shadow-sm bg-dark text-white"
            style={{
              border: "2px solid black",
              borderRadius: "10px",
              minHeight: "320px",
              transition: "box-shadow 0.3s ease-in-out",
              overflow: "hidden",
            }}
          >
            <div style={{ height: "280px" }}>
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>
        </div>

        <div className="col-md-4 d-flex align-items-center">
          <div
            className="card text-center shadow-sm bg-dark text-white w-100 d-flex flex-column justify-content-center"
            style={{
              border: "2px solid black",
              borderRadius: "10px",
              minHeight: "320px",
              transition: "box-shadow 0.3s ease-in-out",
              padding: "2.5rem 1.5rem",
            }}
          >
            <h5 className="mb-3">Total Current Investment</h5>
            <button
              type="button"
              className="btn btn-success btn-lg fw-bold"
              style={{ fontSize: "2.5rem", padding: "0.75rem 1.5rem" }}
            >
              ₹
              <CountUp
                start={0}
                end={totalInvestment}
                duration={2}
                separator=","
                decimals={0}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Existing ticker table unchanged */}
      <div className="text-center mb-4 mt-5 text-dark">
        <h1>Current Market Stocks Overview</h1>
      </div>
      <table className="table table-striped table-hover">
        <thead className="table-dark">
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
              <td>₹{ticker.price.toFixed(2)}</td>
              <td>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleBuy(ticker.symbol, ticker.price)}
                >
                  Buy
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <style>{`
        .hover-shadow:hover {
          box-shadow: 0 0 15px 5px rgba(0,0,0,0.7);
        }
      `}</style>
    </div>
  );
}
