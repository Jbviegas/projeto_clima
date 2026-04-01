const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");

const resultDiv = document.getElementById("result");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const wind = document.getElementById("wind");

// Evento submit do formulário
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();
    if (!city) return;

    try {
        // 1️⃣ Buscar latitude e longitude da cidade
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=pt&format=json`;
        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            alert("Cidade não encontrada 😢");
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // 2️⃣ Buscar dados meteorológicos
        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        const weather = weatherData.current_weather;

        // 3️⃣ Exibir na tela
        cityName.textContent = `${name}, ${country}`;
        temperature.textContent = `🌡️ Temperatura: ${weather.temperature} °C`;
        wind.textContent = `💨 Vento: ${weather.windspeed} km/h`;

        resultDiv.classList.remove("hidden");

    } catch (error) {
        console.error(error);
        alert("Erro ao buscar dados 😢");
    }
});