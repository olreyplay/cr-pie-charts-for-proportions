import { useRef, useEffect } from "react";
import Chart from "chart.js/auto";

function App() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");

    const chart = new Chart(ctx, {
      type: "pie",
      data: {
        labels: ["Organic Search", "Social Media", "Paid Ads", "Direct"],
        datasets: [
          {
            data: [45, 25, 15, 15],
            backgroundColor: [
              "rgba(75, 192, 192, 0.8)",
              "rgba(54, 162, 235, 0.8)",
              "rgba(255, 99, 132, 0.8)",
              "rgba(255, 205, 86, 0.9)",
            ],
            borderColor: "#fff",
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "right" },
          title: {
            display: true,
            text: "Website Traffic Sources",
          },
        },
      },
    });

    chartRef.current = chart;
    return () => chart.destroy();
  }, []);

  return (
    <div style={{ maxWidth: 750, margin: "40px auto" }}>
      <div style={{ height: 420 }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}

export default App;
