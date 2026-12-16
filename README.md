# 🌤️ WeatherNow – Weather App

A responsive weather application built using HTML, CSS and JavaScript that fetches real-time weather information using the Open-Meteo API.

Developed as part of my learning journey at SDM Technology.

## 🚀 Features

- Search weather by city name.
- Current temperature and weather conditions.
- Feels-like temperature, humidity, wind speed and visibility.
- Dynamic weather icons.
- Loading animation while fetching data.
- Error handling for invalid cities and failed API requests.
- Clean, minimalist and responsive UI.
- Default weather information for Bengaluru.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- Open-Meteo Weather API
- Open-Meteo Geocoding API

## 📁 Project Structure

```text
weather-app/
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚙️ How It Works

1. The user enters a city name.
2. The Geocoding API retrieves its latitude and longitude.
3. The Weather API fetches weather information using the coordinates.
4. JavaScript dynamically updates the user interface.
5. Loading, success and error states are handled appropriately.

## 📚 What I Learned

- Fetching data from public APIs using `fetch()`.
- Working with asynchronous JavaScript and `async/await`.
- Handling errors using `try`, `catch` and `finally`.
- Processing JSON responses.
- DOM manipulation and dynamic UI updates.
- Building responsive web applications.

## 💻 How to Run

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Open `index.html` using Live Server.
4. Enter a city name to view its weather information.

## 🌐 API Reference

- [Open-Meteo Weather API](https://open-meteo.com/)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

## 👨‍💻 Author

**Mannan Mehirchandani**

Developed as part of the SDM Technology learning program.