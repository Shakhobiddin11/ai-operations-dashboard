async function loadWeather() {
    const weatherText = document.querySelector(".weather-text");
    const ctx = document.getElementById("weatherChart").getContext("2d");

    try {
        const res = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m&forecast_days=1"
        );
        const data = await res.json();

        const temps = data.hourly.temperature_2m.slice(0, 12);
        const labels = data.hourly.time.slice(0, 12).map(t => t.slice(11,16));

        weatherText.textContent =
            `Current: ${temps[0]}°C`;

        weatherText.classList.remove("loading");

        if (window.weatherChartInstance) {
            window.weatherChartInstance.destroy();
        }

        window.weatherChartInstance = new Chart(ctx, {
            type: "line",
            data: {
                labels: labels,
                datasets: [{
                    label: "Temp °C",
                    data: temps,
                    borderColor: "#2563eb",
                    backgroundColor: "rgba(37,99,235,0.1)",
                    tension: 0.3
                }]
            },
            options: {
              responsive: true,
              plugins: {
                legend: { display: false }
              }
            }
        });

    } catch (error) {
        weatherText.textContent = "Failed to load weather data.";
        weatherText.classList.remove("loading");
    }
}

async function loadExchange() {
    const exchangeEl = document.querySelector("#exchange p");

    try {
        const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
        const data = await res.json();

        exchangeEl.textContent =
            `EUR: ${data.rates.EUR}, GBP: ${data.rates.GBP}`;

        exchangeEl.classList.remove("loading");

    } catch (error) {
        exchangeEl.textContent = "Failed to load exchange rates.";
        exchangeEl.classList.remove("loading");
    }
}

async function loadQuote() {
    const quoteEl = document.querySelector("#quote p");

    try {
        const res = await fetch("https://api.adviceslip.com/advice");
        const data = await res.json();

        quoteEl.textContent =
            `"${data.slip.advice}"`;

        quoteEl.classList.remove("loading");

    } catch (error) {
        quoteEl.textContent = "Failed to load quote.";
        quoteEl.classList.remove("loading");
    }
}

function refreshAll() {
    document.querySelectorAll(".card p").forEach(p => {
        p.textContent = "Loading...";
        p.classList.add("loading");
    });

    loadWeather();
    loadExchange();
    loadQuote();
}

refreshAll();