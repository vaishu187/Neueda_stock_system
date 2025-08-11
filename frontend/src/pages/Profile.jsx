import React, { useEffect, useState, useMemo } from "react";
import { getAllTrades } from "../api/api";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  TimeScale,
  DoughnutController,
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import "chartjs-adapter-date-fns";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  TimeScale,
  DoughnutController
);

export default function Profile() {
  const [trades, setTrades] = useState([]);

  const fetchTrades = () => {
    getAllTrades()
      .then((res) => setTrades(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchTrades();
  }, []);

  // Bar chart - stock-wise net investment
  const { barChartData, barChartOptions } = useMemo(() => {
    const stockMap = {};
    trades.forEach(({ stockTicker, price, volume, buyOrSell }) => {
      if (!stockTicker || !price || !volume) return;
      const tradeValue = price * volume;
      const sign = buyOrSell?.toUpperCase() === "BUY" ? 1 : -1;
      stockMap[stockTicker] = (stockMap[stockTicker] || 0) + sign * tradeValue;
    });

    const labels = Object.keys(stockMap).sort();
    const dataValues = labels.map((label) => parseFloat(stockMap[label].toFixed(2)));

    return {
      barChartData: {
        labels,
        datasets: [
          {
            label: "Net Investment (₹)",
            data: dataValues,
            backgroundColor: "rgba(0, 123, 255, 0.7)",
            borderColor: "rgba(0, 123, 255, 1)",
            borderWidth: 1,
            hoverBackgroundColor: "rgba(0, 123, 255, 0.9)",
            hoverBorderColor: "rgba(0, 123, 255, 1)",
          },
        ],
      },
      barChartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: "white", font: { size: 14 } } },
          title: {
            display: true,
            text: "Stock-wise Net Investment",
            color: "white",
            font: { size: 18, weight: "bold" },
          },
          tooltip: {
            callbacks: {
              label: (context) => `₹ ${parseFloat(context.parsed.y).toLocaleString()}`,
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

  // Doughnut chart - order status distribution
  const doughnutData = useMemo(() => {
    const statusCounts = { PENDING: 0, FILLED: 0, REJECTED: 0, COMPLETED: 0 };

    trades.forEach(({ statusCode, volume, price }) => {
      if (statusCode && statusCounts.hasOwnProperty(statusCode) && volume > 0 && price > 0) {
        statusCounts[statusCode]++;
      }
    });

    return {
      labels: Object.keys(statusCounts),
      datasets: [
        {
          label: "Order Status Distribution",
          data: Object.values(statusCounts),
          backgroundColor: [
            "#FFC107", // Pending amber
            "#0d6efd", // Filled blue
            "#DC3545", // Rejected red
            "#198754", // Completed green
          ],
          hoverOffset: 30,
          borderWidth: 2,
          borderColor: "#000",
        },
      ],
    };
  }, [trades]);

  // Trades grouped by status for ticker summary
  const tradesByStatus = useMemo(() => {
    const group = { PENDING: [], FILLED: [], REJECTED: [], COMPLETED: [] };

    trades.forEach(({ stockTicker, price, volume, statusCode }) => {
      if (!stockTicker || !price || !volume || !statusCode) return;
      if (!group[statusCode]) return;

      const existing = group[statusCode].find((t) => t.stockTicker === stockTicker);
      if (existing) {
        existing.totalVolume += volume;
        existing.totalValue += price * volume;
      } else {
        group[statusCode].push({
          stockTicker,
          totalVolume: volume,
          totalValue: price * volume,
        });
      }
    });

    return group;
  }, [trades]);

  // Line chart - number of trades over time
  const lineChartDataAndOptions = useMemo(() => {
    const dateCountMap = {};
    trades.forEach(({ timestamp }) => {
      if (!timestamp) return;
      const date = new Date(timestamp).toISOString().slice(0, 10);
      dateCountMap[date] = (dateCountMap[date] || 0) + 1;
    });

    const sortedDates = Object.keys(dateCountMap).sort();

    return {
      data: {
        labels: sortedDates,
        datasets: [
          {
            label: "Number of Trades",
            data: sortedDates.map((date) => dateCountMap[date]),
            fill: true,
            backgroundColor: "rgba(13, 110, 253, 0.3)",
            borderColor: "rgba(13, 110, 253, 1)",
            pointBackgroundColor: "rgba(13, 110, 253, 1)",
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            type: "time",
            time: {
              unit: "day",
              tooltipFormat: "PP",
            },
            ticks: { color: "white", font: { size: 13 } },
            grid: { color: "rgba(255,255,255,0.1)" },
            title: { display: true, text: "Date", color: "white" },
          },
          y: {
            beginAtZero: true,
            ticks: { color: "white", font: { size: 13 } },
            grid: { color: "rgba(255,255,255,0.1)" },
            title: { display: true, text: "Number of Trades", color: "white" },
          },
        },
        plugins: {
          legend: { labels: { color: "white", font: { size: 14 } } },
          title: {
            display: true,
            text: "Number of Trades Over Time",
            color: "white",
            font: { size: 18, weight: "bold" },
          },
          tooltip: {
            mode: "index",
            intersect: false,
          },
        },
      },
    };
  }, [trades]);

  // Buy/Sell gauge data
  const { buyRatio, sellRatio } = useMemo(() => {
    let buyCount = 0,
      sellCount = 0;
    trades.forEach(({ buyOrSell }) => {
      if (buyOrSell?.toUpperCase() === "BUY") buyCount++;
      else if (buyOrSell?.toUpperCase() === "SELL") sellCount++;
    });
    const total = buyCount + sellCount || 1; // avoid divide by zero
    return {
      buyRatio: ((buyCount / total) * 100).toFixed(1),
      sellRatio: ((sellCount / total) * 100).toFixed(1),
    };
  }, [trades]);

  // Gauge chart config helper
  const gaugeOptions = (label, color, percent) => ({
    rotation: -90,
    circumference: 180,
    cutout: "75%",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        callbacks: {
          label: () => `${label}: ${percent}%`,
        },
      },
      title: {
        display: true,
        text: `${label} Ratio`,
        color: "white",
        font: { size: 18, weight: "bold" },
        padding: { bottom: 10 },
      },
    },
  });

  const gaugeData = (percent, color) => ({
    datasets: [
      {
        data: [percent, 100 - percent],
        backgroundColor: [color, "rgba(255, 255, 255, 0.1)"],
        borderWidth: 0,
        hoverBackgroundColor: [color, "rgba(255, 255, 255, 0.2)"],
      },
    ],
  });

  return (
    <div className="container mt-4">
       <div className="text-center mb-4 text-dark">
        <h1>Your Trade Analytics </h1>
        <p className="text-muted">Visualize your trading performance!</p>
      </div>

      {/* Bar Chart card */}
      <div
        className="card bg-dark text-white mb-5 shadow-sm"
        style={{
          border: "2px solid black",
          height: "400px",
          overflowX: "auto",
          overflowY: "hidden",
        }}
      >
        <div
          style={{
            minWidth: Math.max(barChartData.labels.length * 70, 500),
            height: "100%",
            margin: "0 auto",
            display: "block",
          }}
        >
          <Bar data={barChartData} options={barChartOptions} />
        </div>
      </div>

      {/* Doughnut + trades by status table */}
      <div
        className="card bg-dark text-white mb-5 shadow-sm p-4"
        style={{ border: "2px solid black", maxHeight: "480px" }}
      >
        <h4 className="text-center mb-4" style={{ fontWeight: "bold" }}>
          Order Status Distribution
        </h4>
        <div
          className="d-flex justify-content-between align-items-start gap-4"
          style={{ height: "420px" }}
        >
          {/* Doughnut Chart */}
          <div style={{ flex: 1, minWidth: 300, maxWidth: 400, height: "100%" }}>
            <Doughnut
              data={doughnutData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 1000 },
                plugins: {
                  legend: {
                    position: "right",
                    labels: { color: "white", font: { size: 14 } },
                  },
                  tooltip: {
                    callbacks: {
                      label: (context) => {
                        const label = context.label || "";
                        const value = context.parsed || 0;
                        return `${label}: ${value} orders`;
                      },
                    },
                  },
                },
              }}
            />
          </div>

          {/* Trades by status table */}
          <div
            style={{
              flex: 2,
              minWidth: 300,
              maxHeight: "100%",
              overflowY: "auto",
              fontSize: "0.9rem",
            }}
          >
            {["PENDING", "COMPLETED", "FILLED", "REJECTED"].map((status) => (
              <div key={status} className="mb-3">
                <h5 className="text-uppercase">{status}</h5>
                {tradesByStatus[status].length === 0 ? (
                  <p className="text-muted fst-italic">No trades</p>
                ) : (
                  <table
                    className="table table-sm table-bordered table-striped mb-0"
                    style={{ color: "white" }}
                  >
                    <thead className="table-dark">
                      <tr>
                        <th>Ticker</th>
                        <th>Total Volume</th>
                        <th>Total Value (₹)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tradesByStatus[status].map(({ stockTicker, totalVolume, totalValue }) => (
                        <tr key={stockTicker}>
                          <td>{stockTicker}</td>
                          <td>{totalVolume}</td>
                          <td>{totalValue.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Line Chart card for number of trades over time */}
      <div
        className="card bg-dark text-white mb-5 shadow-sm p-4"
        style={{ border: "2px solid black", height: 400 }}
      >
        <Line data={lineChartDataAndOptions.data} options={lineChartDataAndOptions.options} />
      </div>

      {/* Buy and Sell Gauges */}
      <div
        className="card bg-dark text-white mb-5 shadow-sm p-4"
        style={{ border: "2px solid black" }}
      >
        <h4 className="text-center mb-4" style={{ fontWeight: "bold" }}>
          Buy vs Sell Ratio
        </h4>
        <div className="d-flex justify-content-center gap-5 flex-wrap">
          {/* Buy Gauge */}
          <div
            style={{
              width: 220,
              height: 240,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Doughnut
              data={gaugeData(buyRatio, "#198754")}
              options={gaugeOptions("Buy", "#198754", buyRatio)}
            />
            <div
              className="text-center mt-2"
              style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#198754" }}
            >
              {buyRatio}% Buy
            </div>
          </div>

          {/* Sell Gauge */}
          <div
            style={{
              width: 220,
              height: 240,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Doughnut
              data={gaugeData(sellRatio, "#DC3545")}
              options={gaugeOptions("Sell", "#DC3545", sellRatio)}
            />
            <div
              className="text-center mt-2"
              style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#DC3545" }}
            >
              {sellRatio}% Sell
            </div>
          </div>
        </div>
      </div>

     
    </div>
  );
}
