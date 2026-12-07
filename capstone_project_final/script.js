const searchCityForm = document.querySelector("#searchCity");
const cityInput = document.querySelector("#cityInput");
const searchMessage = document.querySelector("#searchMessage");

async function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_key}&units=imperial`;
    const response = await fetch(url);
    
    if (response.status === 404) {
        throw new Error("City not found.");
    }

    if (!response.ok) {
        throw new Error(`Weather service error (${response.status})`);
    }

    return response.json();

}

searchCityForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const city = cityInput.value.trim();
    if (city.length < 2) {
        searchMessage.textContent = "Please enter at least 2 characters.";
        return;
    }
    searchMessage.textContent = `Searching for weather in ${city}...`;
    try {
        const weatherData = await fetchWeather(city);
        // console.log(weatherData);
        renderWeather(weatherData);
        const forecastData = await fetchForecast(city);
        const dailyForecast = groupForecastByDate(forecastData);
        renderForecast(dailyForecast);
        searchMessage.textContent = "";
    } catch (error) {
        searchMessage.textContent = `error: ${error.message}`;
        console.error(error);
    }
});

function renderWeather(weatherData) {
    document.querySelector("#weatherCity").textContent = `${weatherData.name}, ${weatherData.sys.country}`;
    document.querySelector("#weatherTemperature").textContent = `${Math.round(weatherData.main.temp)}°F`;
    document.querySelector("#weatherCondition").textContent = `${weatherData.weather[0].description}`;
}

async function fetchForecast(city) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_key}&units=imperial`;
    const response = await fetch(url);

    if (response.status === 404) {
        throw new Error("City not found.");
    }

    if (!response.ok) {
        throw new Error(`Forecast service error (${response.status})`);
    }

    return response.json();
}

function groupForecastByDate(forecastData) {
    const days = {};

    forecastData.list.forEach((entry) => {
        // Shift the timestamp to local time.
        const local = new Date((entry.dt + forecastData.city.timezone) * 1000);
        const date = local.toISOString().slice(0, 10); // Extract MM-DD-YYYY
        const hourFromNoon = Math.abs(local.getUTCHours() - 12);

        if (!days[date]) {
            days[date] = {
                date,
                high: entry.main.temp_max,
                // middle: entry.main.temp_mid,
                low: entry.main.temp_min,
                description: entry.weather[0].description,
                icon: entry.weather[0].icon,
                closestToNoon: hourFromNoon

            };
            return;
    }

        const day = days[date];
        day.high = Math.max(day.high, entry.main.temp_max);
        day.low = Math.min(day.low, entry.main.temp_min);

        //Use the entry closest to noon for description and icon
        if (hourFromNoon < day.closestToNoon) {
            day.closestToNoon = hourFromNoon;
            day.description = entry.weather[0].description;
            day.icon = entry.weather[0].icon;
        }
    });

    return Object.values(days).slice(0, 5);
    // What does slice(0, 5) do? It limits the forecast to the next 5 days.
}

function renderForecast(dailyForecast) {
    const forecastCards = document.querySelector("#forecastCards");
    forecastCards.innerHTML = "";

    dailyForecast.forEach((day) => {
        const card = document.createElement("div");
        card.className = "forecast-card";

        const date = document.createElement("h3");
        date.textContent = day.date;
        
        const icon = document.createElement("img");
        icon.src = `https://openweathermap.org/img/wn/${day.icon}.png`;
        icon.alt = day.description;

        const temp = document.createElement("p");
        temp.textContent = `${Math.round(day.high)}° / ${Math.round(day.low)}°`;

        const description = document.createElement("p");
        description.textContent = day.description;

        card.appendChild(date);
        card.appendChild(icon);
        card.appendChild(temp);
        card.appendChild(description);
        forecastCards.appendChild(card);
    });
}