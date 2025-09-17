import React from "react";
const API_URL = import.meta.env.VITE_COIN_API_URL;
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import Spinner from "./Spinner";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale,
} from "chart.js";
import "chartjs-adapter-date-fns";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
);

const CoinChart = ({ coinID }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async function () {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/${coinID}/market_chart?vs_currency=usd&days=7`
      );
      const data = await res.json();

      const prices = data.prices.map((price) => ({
        x: price[0], // timestamp
        y: price[1], // price
      }));

      setChartData({
        labels: prices.map((p) => p.x),
        datasets: [
          {
            label: "Price (USD)", 
            data: prices.map((p) => p.y),
            fill: true,
            borderColor: "#007bff",
            backgroundColor: "rgba(0, 123, 255, 0.1)",
            pointRadius: 0,
            tension: 0.3,
          },
        ],
      });

      setLoading(false);
    })();
  }, [coinID]);

  if (loading || !chartData) {
    return <Spinner />;
  }

  return (
    <div className="mt-10 w-full">
      <Line
        data={chartData}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: { mode: "index", intersect: false },
          },
          scales: {
            x: {
              type: "time",
              time: { unit: "day" },
              ticks: {
                autoSkip: true,
                maxTicksLimit: 7,
              },
            },
            y: {
              ticks: {
                callback: (value) => `$${value.toLocaleString()}`,
              },
            },
          },
        }}
      />
    </div>
  );
};

export default CoinChart;
