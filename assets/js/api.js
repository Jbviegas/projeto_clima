const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");

const resultDiv = document.getElementById("result");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const wind = document.getElementById("wind");
const description = document.getElementById("description");
const dateElement = document.getElementById("date");
const weatherIcon = document.getElementById("weatherIcon");


// 🌦️ Tradução dos códigos de clima da Open-Meteo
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

// 📅 Formatar data completa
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

// 🎨 Fundo dia/noite
function setBackground(isDay) {
    document.body.className = isDay ? "day" : "night";
}


// 🚀 Evento principal
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();
    if (!city) return;

    try {
        resultDiv.classList.add("hidden");

        // 1️⃣ Buscar coordenadas
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=pt&format=json`;
        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) throw new Error("Erro na API de geolocalização");

        const geoData = await geoResponse.json();

        if (!geoData.results) {
            alert("Cidade não encontrada 😢");
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // 2️⃣ Buscar clima atual
        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) throw new Error("Erro na API do clima");

        const weatherData = await weatherResponse.json();
        const weather = weatherData.current_weather;

        // 3️⃣ Traduzir clima
        const [desc, icon] = getWeatherInfo(weather.weathercode);

        // 4️⃣ Preencher tela
        cityName.textContent = `${name}, ${country}`;
        temperature.textContent = `🌡️ Temperatura: ${weather.temperature} °C`;
        wind.textContent = `💨 Vento: ${weather.windspeed} km/h`;
        description.textContent = desc;
        dateElement.textContent = formatDate();

        weatherIcon.className = `wi ${icon}`;

        // 5️⃣ Mudar fundo dia/noite
        setBackground(weather.is_day === 1);

        resultDiv.classList.remove("hidden");

    } catch (error) {
        console.error(error);
        alert("Erro ao buscar dados. Verifique sua conexão ou tente novamente.");
    }
});