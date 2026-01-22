fetch("http://localhost:3000/api/portfolio")
  .then(response => response.json())
  .then(data => {

    let totalInvested = 0;
    let totalCurrent = 0;

    let labels = [];
    let invested = [];
    let current = [];

    data.portfolio.forEach(item => {
      totalInvested += item.investment;
      totalCurrent += item.current;

      labels.push(item.asset);
      invested.push(item.investment);
      current.push(item.current);
    });

    const profit = totalCurrent - totalInvested;

    document.getElementById("summary").innerHTML = `
      <h2>Portfolio Summary</h2>
      <p>Total Invested: ₹${totalInvested}</p>
      <p>Current Value: ₹${totalCurrent}</p>
      <p style="color:${profit >= 0 ? 'green' : 'red'}">
        Profit / Loss: ₹${profit}
      </p>
    `;

    // Pie Chart
    new Chart(document.getElementById("pieChart"), {
      type: "pie",
      data: {
        labels: labels,
        datasets: [{
          data: invested,
          backgroundColor: ["#4CAF50", "#2196F3", "#FFC107"]
        }]
      }
    });

    // Bar Chart
    new Chart(document.getElementById("barChart"), {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Invested Amount",
            data: invested,
            backgroundColor: "#9C27B0"
          },
          {
            label: "Current Value",
            data: current,
            backgroundColor: "#03A9F4"
          }
        ]
      }
    });

    document.getElementById("insights").innerHTML =
      profit >= 0
        ? "<h2>AI Insight</h2><p>📈 Portfolio is performing well.</p>"
        : "<h2>AI Insight</h2><p>📉 Portfolio needs review.</p>";
  })
  .catch(error => {
    console.error("Error fetching data:", error);
  });
