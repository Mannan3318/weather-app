const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const weatherCard = document.getElementById("weather-card");
const searchButton = searchForm.querySelector("button");

searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city) {
        getWeather(city);
    }
});

async function getWeather(city) {
    loading.hidden = false;
    error.hidden = true;
    weatherCard.hidden = true;
    searchButton.disabled = true;

    try {
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to search for the city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please enter a valid city.");
        }

        const location = geoData.results[0];

        const { latitude, longitude, name, country } = location;

        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=visibility&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const weatherData = await weatherResponse.json();

        console.log(weatherData);

        displayWeather(name, country, weatherData);

    } catch (err) {
        error.textContent = err.message;
        error.hidden = false;
    } finally {
        loading.hidden = true;
        searchButton.disabled = false;
    }
}

function displayWeather(name, country, data) {
    const current = data.current;

    const weather = getWeatherCondition(current.weather_code);

    document.getElementById("city-name").textContent =
        `${name}, ${country}`;

    document.getElementById("date").textContent =
        new Date(current.time.split("T")[0] + "T12:00:00").toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("temperature").textContent =
        `${Math.round(current.temperature_2m)}°C`;

    document.getElementById("weather-icon").textContent =
        weather.icon;

    document.getElementById("description").textContent =
        weather.description;

    document.getElementById("feels-like").textContent =
        `${Math.round(current.apparent_temperature)}°C`;

    document.getElementById("humidity").textContent =
        `${current.relative_humidity_2m}%`;

    document.getElementById("wind-speed").textContent =
        `${current.wind_speed_10m} km/h`;

    const currentHour = current.time.slice(0, 13) + ":00";
    const hourIndex = data.hourly.time.indexOf(currentHour);

    const visibility = data.hourly.visibility[hourIndex];

    document.getElementById("visibility").textContent =
        visibility != null
            ? `${(visibility / 1000).toFixed(1)} km`
            : "N/A";

    weatherCard.hidden = false;
}

function getWeatherCondition(code) {
    if (code === 0) {
        return { icon: "☀️", description: "Clear Sky" };
    }

    if (code === 1 || code === 2) {
        return { icon: "⛅", description: "Partly Cloudy" };
    }

    if (code === 3) {
        return { icon: "☁️", description: "Overcast" };
    }

    if (code === 45 || code === 48) {
        return { icon: "🌫️", description: "Foggy" };
    }

    if (code >= 51 && code <= 57) {
        return { icon: "🌦️", description: "Drizzle" };
    }

    if (code >= 61 && code <= 67) {
        return { icon: "🌧️", description: "Rainy" };
    }

    if (code >= 71 && code <= 77) {
        return { icon: "❄️", description: "Snowy" };
    }

    if (code >= 80 && code <= 82) {
        return { icon: "🌧️", description: "Rain Showers" };
    }

    if (code === 85 || code === 86) {
        return { icon: "🌨️", description: "Snow Showers" };
    }

    if (code >= 95 && code <= 99) {
        return { icon: "⛈️", description: "Thunderstorm" };
    }

    return { icon: "🌡️", description: "Unknown Weather" };
}

cityInput.value = "Bengaluru";
getWeather("Bengaluru");
