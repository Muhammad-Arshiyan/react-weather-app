import React, { useEffect, useRef, useState } from "react";
import search_icon from "../../assets/search.png";
import clear_icon from "../../assets/clear.png";
import cloud_icon from "../../assets/cloud.png";
import drizzle_icon from "../../assets/drizzle.png";
import rain_icon from "../../assets/rain.png";
import snow_icon from "../../assets/snow.png";
import humidity_icon from "../../assets/humidity.png";
import wind_icon from "../../assets/wind.png";

import "./Weather.css";

const Weather = () => {
    const inputRef = useRef();

    const [weatherData, setWeatherData] = useState(null);

    const weatherIcons = {
        "01d": clear_icon,
        "01n": clear_icon,
        "02d": cloud_icon,
        "02n": cloud_icon,
        "03d": cloud_icon,
        "03n": cloud_icon,
        "04d": drizzle_icon,
        "04n": drizzle_icon,
        "09d": rain_icon,
        "09n": rain_icon,
        "10d": rain_icon,
        "10n": rain_icon,
        "11d": rain_icon,
        "11n": rain_icon,
        "13d": snow_icon,
        "13n": snow_icon,
    };

    const search = async (city) => {
        if (!city) return;

        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

            const response = await fetch(url);
            const data = await response.json();

            if (data.cod !== 200) {
                alert(data.message);
                return;
            }

            const icon =
                weatherIcons[data.weather[0].icon] || clear_icon;

            setWeatherData({
                city: data.name,
                country: data.sys.country,
                temperature: Math.round(data.main.temp),
                humidity: data.main.humidity,
                wind: data.wind.speed,
                description: data.weather[0].description,
                icon,
            });
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        search("New York");
    }, []);

    return (
        <div className="weather">
            <div className="input-field">
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search City..."
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            search(inputRef.current.value);
                        }
                    }}
                />

                <img
                    src={search_icon}
                    alt="Search"
                    onClick={() => search(inputRef.current.value)}
                />
            </div>

            {weatherData && (
                <>
                    <img
                        src={weatherData.icon}
                        alt="Weather"
                        className="weather-icon"
                    />

                    <p className="temperature">
                        {weatherData.temperature}°C
                    </p>

                    <p className="location">
                        {weatherData.city}, {weatherData.country}
                    </p>

                    <p className="description">
                        {weatherData.description}
                    </p>

                    <div className="weather-data">
                        <div className="col">
                            <img
                                src={humidity_icon}
                                alt="Humidity"
                            />
                            <div>
                                <p>{weatherData.humidity}%</p>
                                <span>Humidity</span>
                            </div>
                        </div>

                        <div className="col">
                            <img
                                src={wind_icon}
                                alt="Wind"
                            />
                            <div>
                                <p>{weatherData.wind} km/h</p>
                                <span>Wind Speed</span>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Weather;