// =====================================================
// 🔥 FUNÇÃO PURA — TESTÁVEL PELO JEST (SEM DOM)
// =====================================================
async function getWeatherByCity(city) {
    if (!city || city.trim() === "") {
        throw new Error("Cidade é obrigatória");
    }

    // GEOLOCALIZAÇÃO
    const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=pt&format=json`;
    const geoResponse = await fetch(geoURL);

    if (!geoResponse.ok) {
        throw new Error("Erro na API de geolocalização");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
        throw new Error("Cidade não encontrada");
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // CLIMA
    const weatherURL =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    const weatherResponse = await fetch(weatherURL);

    if (!weatherResponse.ok) {
        throw new Error("Erro na API do clima");
    }

    const weatherData = await weatherResponse.json();

    if (!weatherData.current_weather) {
        throw new Error("Formato inesperado da resposta");
    }

    return {
        city: `${name}, ${country}`,
        temperature: weatherData.current_weather.temperature
    };
}

// 👇 Export necessário para o Jest
if (typeof module !== "undefined") {
    module.exports = { getWeatherByCity };
}


// =====================================================
// 🌐 TUDO ABAIXO SÓ RODA NO NAVEGADOR (DOM)
// =====================================================
if (typeof document !== "undefined") {

    const form = document.getElementById("weatherForm");
    const cityInput = document.getElementById("cityInput");

    const resultDiv = document.getElementById("result");
    const cityName = document.getElementById("cityName");
    const temperature = document.getElementById("temperature");
    const wind = document.getElementById("wind");
    const description = document.getElementById("description");
    const dateElement = document.getElementById("date");
    const weatherIcon = document.getElementById("weatherIcon");

    // 🌦️ Tradução dos códigos
    function getWeatherInfo(code) {
        const weatherCodes = {
            0: ["Céu limpo", "wi-day-sunny"],
            1: ["Principalmente limpo", "wi-day-sunny-overcast"],
            2: ["Parcialmente nublado", "wi-day-cloudy"],
            3: ["Nublado", "wi-cloud"],
            45: ["Névoa", "wi-fog"],
            48: ["Nevoeiro", "wi-fog"],
            51: ["Garoa leve", "wi-sprinkle"],
            53: ["Garoa moderada", "wi-sprinkle"],
            55: ["Garoa intensa", "wi-sprinkle"],
            61: ["Chuva leve", "wi-rain"],
            63: ["Chuva moderada", "wi-rain"],
            65: ["Chuva forte", "wi-rain"],
            71: ["Neve leve", "wi-snow"],
            80: ["Pancadas de chuva", "wi-showers"],
            95: ["Tempestade", "wi-thunderstorm"]
        };

        return weatherCodes[code] || ["Clima desconhecido", "wi-na"];
    }

    function formatDate() {
        const now = new Date();
        return now.toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    function setBackground(isDay) {
        document.body.className = isDay ? "day" : "night";
    }

    function getDayName(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString("pt-BR", { weekday: "short" });
    }

    function renderForecast(daily) {
        const forecastDiv = document.getElementById("forecast");
        forecastDiv.innerHTML = "";

        for (let i = 0; i < 7; i++) {
            const dayName = getDayName(daily.time[i]);
            const max = daily.temperature_2m_max[i];
            const min = daily.temperature_2m_min[i];
            const code = daily.weathercode[i];

            const [desc, icon] = getWeatherInfo(code);

            const card = document.createElement("div");
            card.className = "day-card";

            card.innerHTML = `
                <div class="day-name">${dayName}</div>
                <i class="wi ${icon}" style="font-size:20px"></i>
                <div>${desc}</div>
                <div>⬆️ ${max}°C</div>
                <div>⬇️ ${min}°C</div>
            `;

            forecastDiv.appendChild(card);
        }
    }

    // 🚀 Evento principal (interface)
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const city = cityInput.value.trim();
        if (!city) return;

        try {
            resultDiv.classList.add("hidden");

            const data = await getWeatherByCity(city);

            cityName.textContent = data.city;
            temperature.textContent = `🌡️ Temperatura: ${data.temperature} °C`;
            dateElement.textContent = formatDate();

            resultDiv.classList.remove("hidden");

        } catch (error) {
            alert(error.message);
        }
    });
}