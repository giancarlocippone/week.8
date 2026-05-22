let chart;

function addOption() {
  const tbody = document.querySelector("#optionsTable tbody");

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>
      <select>
        <option value="call">Call</option>
        <option value="put">Put</option>
      </select>
    </td>
    <td>
      <select>
        <option value="long">Long</option>
        <option value="short">Short</option>
      </select>
    </td>
    <td>
      <input type="number" value="100" step="1">
    </td>
    <td>
      <input type="number" value="1" step="1">
    </td>
    <td>
      <button onclick="this.parentElement.parentElement.remove()">X</button>
    </td>
  `;

  tbody.appendChild(row);
}

function optionPayoff(type, position, strike, quantity, price) {
  let payoff = 0;

  if (type === "call") {
    payoff = Math.max(price - strike, 0);
  } else if (type === "put") {
    payoff = Math.max(strike - price, 0);
  }

  if (position === "short") {
    payoff = -payoff;
  }

  return quantity * payoff;
}

function generatePayoff() {
  const rows = document.querySelectorAll("#optionsTable tbody tr");

  let options = [];

  rows.forEach(row => {
    const cells = row.querySelectorAll("td");

    const type = cells[0].querySelector("select").value;
    const position = cells[1].querySelector("select").value;
    const strike = parseFloat(cells[2].querySelector("input").value);
    const quantity = parseFloat(cells[3].querySelector("input").value);

    options.push({ type, position, strike, quantity });
  });

  let prices = [];
  let payoffs = [];

  for (let price = 0; price <= 200; price += 1) {
    let totalPayoff = 0;

    options.forEach(opt => {
      totalPayoff += optionPayoff(
        opt.type,
        opt.position,
        opt.strike,
        opt.quantity,
        price
      );
    });

    prices.push(price);
    payoffs.push(totalPayoff);
  }

  const ctx = document.getElementById("payoffChart").getContext("2d");

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: prices,
      datasets: [{
        label: "Payoff globale",
        data: payoffs,
        borderWidth: 2,
        fill: false
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Prezzo finale del sottostante S_T"
          }
        },
        y: {
          title: {
            display: true,
            text: "Payoff totale"
          }
        }
      }
    }
  });
}

addOption();
generatePayoff();