# 🌦️ React Weather App

A modern and responsive **Weather App** built with **React + Vite** that provides real-time weather information using the **OpenWeather API**. Search for any city to view the current temperature, weather condition, humidity, and wind speed with a clean purple-themed user interface.

---

## 📸 Preview

<img width="1366" height="728" alt="Weather-app - Google Chrome 7_23_2026 6_38_50 PM" src="https://github.com/user-attachments/assets/a055f6e9-2312-46ab-93eb-2451fbc84d62" />


---

## ✨ Features

- 🌍 Search weather by city name
- 🌡️ Real-time temperature
- ☁️ Dynamic weather icons
- 💧 Humidity information
- 💨 Wind speed
- 📱 Fully Responsive Design
- ⚡ Fast performance with Vite
- 🎨 Modern Purple UI
- 🔄 Auto fetch weather on page load
- ❌ Handles invalid city names
- 🧹 Clean and reusable React components

---

## 🛠️ Built With

- React
- Vite
- JavaScript (ES6+)
- CSS3
- OpenWeather API

---

## 📂 Project Structure

```text
my-app/
│
├── public/
│
├── src/
│   ├── assets/
│   │   ├── clear.png
│   │   ├── cloud.png
│   │   ├── drizzle.png
│   │   ├── rain.png
│   │   ├── snow.png
│   │   ├── humidity.png
│   │   ├── wind.png
│   │   └── search.png
│   │
│   ├── components/
│   │   └── Weather/
│   │       ├── Weather.jsx
│   │       └── Weather.css
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## ⚛️ React Hooks Used

### useState

Used to store and update weather information.

- Weather data
- Temperature
- Humidity
- Wind speed
- City name
- Weather icon

---

### useEffect

Used to automatically fetch weather data when the application loads.

Example:

```jsx
useEffect(() => {
    search("Karachi");
}, []);
```

---

### useRef

Used to directly access the search input field.

Example:

```jsx
const inputRef = useRef();
```

---

## 🌐 Weather Information

The app displays:

- 🌡️ Temperature
- 📍 City Name
- ☁️ Weather Condition
- 💧 Humidity
- 💨 Wind Speed

---

## 🚀 Getting Started

### Clone Repository

```bash
git clone https://github.com/your-username/react-weather-app.git
```

### Go to Project

```bash
cd react-weather-app
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file.

```env
VITE_APP_ID=YOUR_OPENWEATHER_API_KEY
```

---

## 📦 Build

```bash
npm run build
```

---

## 👨‍💻 Author

**Muhammad Arshiyan**

Frontend Developer

---

## ⭐ If you like this project

Give it a ⭐ on GitHub.

---

## 📄 License

This project is open source and available under the MIT License.
