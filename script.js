const searchButton = document.getElementById("search-button");
const cityInput = document.getElementById("city-input");

const weatherDetails = document.getElementById("weather-details");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");

const errorBox = document.getElementById("error");
const errorMessage = document.getElementById("errormessage");
const loading = document.getElementById("loading");

const API_KEY = "f888bc62ba8bd6ec8321789d954cf2be"; // OpenWeatherMap API key

searchButton.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        showError("Please enter a city name");
        return;
    }

    getWeather(city);
});

async function getWeather(city) {
    try {
        loading.classList.remove("hidden");
        errorBox.classList.add("hidden");
        weatherDetails.classList.add("hidden");

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        cityName.textContent = data.name;
        temperature.textContent = `🌡 Temperature: ${data.main.temp} °C`;
        description.textContent = `☁ Description: ${data.weather[0].description}`;
        humidity.textContent = `💧 Humidity: ${data.main.humidity} %`;
        windSpeed.textContent = `🌬 Wind Speed: ${data.wind.speed} m/s`;

        weatherDetails.classList.remove("hidden");
    } catch (error) {
        showError(error.message);
    } finally {
        loading.classList.add("hidden");
    }
}

function showError(message) {
    errorMessage.textContent = message;
    errorBox.classList.remove("hidden");
}
