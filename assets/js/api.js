/******************************************************
 * SEÇÃO 1 — ELEMENTOS DO DOM (só existem no navegador)
 ******************************************************/
let form, cityInput, resultDiv, cityName, temperature, wind,
    description, dateElement, weatherIcon;

if (typeof document !== "undefined") {
    form = document.getElementById("weatherForm");
    cityInput = document.getElementById("cityInput");
    resultDiv = document.getElementById("result");
    cityName = document.getElementById("cityName");
    temperature = document.getElementById("temperature");
    wind = document.getElementById("wind");
    description = document.getElementById("description");
    dateElement = document.getElementById("date");
    weatherIcon = document.getElementById("weatherIcon");
}

/******************************************************
 * FUNÇÃO TESTÁVEL PELO JEST (NÃO USA DOM)
 ******************************************************/
/**
 * Busca apenas dados básicos (usado pelos testes)
 * @param {string} city
 * @returns {Promise<{city:string, temperature:number}>}
 */
async function getWeatherByCity(city) {
    if (!city || city.trim() === "") {
        throw new Error("Cidade é obrigatória");
    }

    const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=pt&format=json`;
    const geoResponse = await fetch(geoURL);
    if (!geoResponse.ok) throw new Error("Erro na API de geolocalização");

    const geoData = await geoResponse.json();

    // 🔥 validação correta para o Jest
    if (!geoData.results || geoData.results.length === 0) {
        throw new Error("Cidade não encontrada");
    }

    const { latitude, longitude, name, country } = geoData.results[0];
    const weatherURL =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    const weatherResponse = await fetch(weatherURL);
    if (!weatherResponse.ok) throw new Error("Erro na API do clima");

    const weatherData = await weatherResponse.json();
    if (!weatherData.current_weather) throw new Error("Formato inesperado da resposta");

    return {
        city: `${name}, ${country}`,
        temperature: weatherData.current_weather.temperature
    };
}

/******************************************************
 * FUNÇÃO COMPLETA (USADA PELA INTERFACE)
 ******************************************************/
/**
 * Busca clima atual + previsão de 7 dias
 * @param {string} city
 * @returns {Promise<Object>}
 */
async function getWeatherFullData(city) {
    if (!city || city.trim() === "") {
        throw new Error("Cidade é obrigatória");
    }

    const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=pt&format=json`;
    const geoResponse = await fetch(geoURL);
    if (!geoResponse.ok) throw new Error("Erro na API de geolocalização");

    const geoData = await geoResponse.json();
    if (!geoData.results || geoData.results.length === 0) {
        throw new Error("Cidade não encontrada");
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherURL =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`;

    const weatherResponse = await fetch(weatherURL);
    if (!weatherResponse.ok) throw new Error("Erro na API do clima");

    const weatherData = await weatherResponse.json();

    return {
        location: `${name}, ${country}`,
        current: weatherData.current_weather,
        daily: weatherData.daily
    };
}

// Export para o Jest
if (typeof module !== "undefined") {
    module.exports = { getWeatherByCity };
}

/******************************************************
 * FUNÇÕES AUXILIARES DA INTERFACE
 ******************************************************/
function getWeatherInfo(code) {
    const weatherCodes = {
        0: ["Céu limpo", "wi-day-sunny"],
        1: ["Principalmente limpo", "wi-day-sunny-overcast"],
        2: ["Parcialmente nublado", "wi-day-cloudy"],
        3: ["Nublado", "wi-cloud"],
        61: ["Chuva leve", "wi-rain"],
        63: ["Chuva moderada", "wi-rain"],
        65: ["Chuva forte", "wi-rain"],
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
    if (!document) return;
    document.body.className = isDay ? "day" : "night";
}

function getDayName(dateStr) {
    return new Date(dateStr)
        .toLocaleDateString("pt-BR", { weekday: "short" });
}

function renderForecast(daily) {
    const forecastDiv = document.getElementById("forecast");
    forecastDiv.innerHTML = "";

    for (let i = 0; i < 7; i++) {
        const [desc, icon] = getWeatherInfo(daily.weathercode[i]);

        const card = document.createElement("div");
        card.className = "day-card";
        card.innerHTML = `
            <div class="day-name">${getDayName(daily.time[i])}</div>
            <i class="wi ${icon}"></i>
            <div>${desc}</div>
            <div>⬆️ ${daily.temperature_2m_max[i]}°C</div>
            <div>⬇️ ${daily.temperature_2m_min[i]}°C</div>
        `;
        forecastDiv.appendChild(card);
    }
}

/******************************************************
 * EVENTO PRINCIPAL DO FORMULÁRIO
 ******************************************************/
if (typeof document !== "undefined") {
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const city = cityInput.value.trim();
        if (!city) return;

        try {
            resultDiv.classList.add("hidden");

            const data = await getWeatherFullData(city);
            const weather = data.current;

            const [desc, icon] = getWeatherInfo(weather.weathercode);

            cityName.textContent = data.location;
            temperature.textContent = `🌡️ Temperatura: ${weather.temperature} °C`;
            wind.textContent = `💨 Vento: ${weather.windspeed} km/h`;
            description.textContent = desc;
            dateElement.textContent = formatDate();
            weatherIcon.className = `wi ${icon}`;

            setBackground(weather.is_day === 1);
            renderForecast(data.daily);

            resultDiv.classList.remove("hidden");

        } catch (error) {
            alert(error.message);
            console.error(error);
        }
    });
}