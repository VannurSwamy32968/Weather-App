import React, { useState, useEffect } from "react";
import "./App.css";

const App = () => {
  const [city, setCity] = useState("Hyderabad"); // Default city
  const [inputCity, setInputCity] = useState(""); // Input field value
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);

  // Function to fetch weather
  const fetchData = async (searchCity) => {
    if (!searchCity) return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=83a2fa7eb1ad4a0f7fe5a7b563cddd93&units=metric`
      );
      const data = await response.json();
      setWeather(data);

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${searchCity}&appid=83a2fa7eb1ad4a0f7fe5a7b563cddd93&units=metric`
      );
      const forecastData = await forecastRes.json();
      setForecast(forecastData);

      setCity(searchCity); // Update displayed city
    } catch (err) {
      console.error("Error fetching data:", err);
      alert("City not found!");
    } finally {
      setLoading(false);
    }
  };

  // Fetch Hyderabad weather on initial render
  useEffect(() => {
    fetchData(city);
  }, []);

  const formatTime = (timestamp) => new Date(timestamp * 1000).toLocaleTimeString();

  return (
    <>
      <div className="Searchbar gap-2">
        <div className="border border-white searchParentDiv d-flex gap-4">
          <input
            type="text"
            className="inputField"
            placeholder="Search City"
            value={inputCity}
            onChange={(e) => setInputCity(e.target.value)}
          />
          {/* <img
            src="../public/assets/weatherpics/search.svg"
            alt="search"
            className="searchicon"
            onClick={() => {
              if (inputCity.trim() !== "") fetchData(inputCity.trim());
              setInputCity("");
            }}
          /> */}
          <button  onClick={() => {
              if (inputCity.trim() !== "") fetchData(inputCity.trim());
              setInputCity("");
            }}>Search</button>
        </div>
      </div>

      {loading && <h3>Loading...</h3>}

      {weather && (
        <div className="mainContentParent d-flex">
          <div className="leftdiv">
            <div className="currentDiv leftChild p-3 d-flex flex-column gap-2">
              <h6 className="m-0" id="city">{weather.name}</h6>
              <h5 className="m-0" id="cityTemp">{weather.main.temp} &deg;C</h5>
              <h6 className="m-0" id="cityDesc">{weather.weather[0].description}</h6>
              <hr className="line" />
              <div className="d-flex gap-2">
                <img src="../public/assets/weatherpics/calen.jpg" alt="" width="25px"/>
                <h6 className="m-0" id="date">{new Date().toLocaleDateString()}</h6>
              </div>
              <div className="d-flex gap-2">
                <img src="../public/assets/weatherpics/time.jpg" alt="" width="25px"/>
                <h6 className="m-0" id="time">{new Date().toLocaleTimeString()}</h6>
              </div>
            </div>

            <div className="next5days leftChild p-3 d-flex flex-column gap-2">
              <h6 className="m-0" id="coming">Coming 5 days</h6>
              <div className="d-flex flex-column">
                {forecast?.list?.filter((_, i) => i % 8 === 0).slice(0,5).map((f, index) => (
                  <div key={index} className="forecastRow d-flex align-items-center justify-content-between p-2">
                    <div className="d-flex gap-1 align-items-center">
                      <img src={`http://openweathermap.org/img/wn/${f.weather[0].icon}.png`} alt="" width="35px"/>
                      <h6 className="m-0">{Math.round(f.main.temp)} &deg;C</h6>
                    </div>
                    <h6 className="m-0">{new Date(f.dt_txt).toLocaleDateString("en-US", { weekday: 'long' })}</h6>
                    <h6 className="m-0">{new Date(f.dt_txt).toLocaleDateString()}</h6>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rightdiv">
            <div className="rightRow rowOne d-flex gap-2 justify-content-between align-items-center">
              <div className="extraMetric d-flex gap-3">
                <img src="../public/assets/weatherpics/water.svg" alt="" width="35px"/>
                <div>
                  <h6 className="m-0">Humidity</h6>
                  <h6 className="m-0">{weather.main.humidity} %</h6>
                </div>
              </div>
              <div className="extraMetric d-flex gap-3">
                <img src="../public/assets/weatherpics/water.svg" alt="" width="35px"/>
                <div>
                  <h6 className="m-0">Wind</h6>
                  <h6 className="m-0">{weather.wind.speed} m/s</h6>
                </div>
              </div>
              <div className="extraMetric d-flex gap-3">
                <img src="../public/assets/weatherpics/water.svg" alt="" width="35px"/>
                <div>
                  <h6 className="m-0">Pressure</h6>
                  <h6 className="m-0">{weather.main.pressure} hPa</h6>
                </div>
              </div>
            </div>

            <div className="rightRow rowTwo d-flex justify-content-center gap-4">
              <div className="sunRise m-2 p-3">
                <h5 className="m-0">Sunrise & Sunset</h5>
                <div className="d-flex align-items-center justify-content-between">
                  <div className="sunrisediv d-flex gap-3 align-items">
                    <img src="../public/assets/weatherpics/sun2.jpg" alt="" width="60px"/>
                    <div>
                      <h6 className="m-0">Sunrise</h6>
                      <h5 className="m-0">{formatTime(weather.sys.sunrise)}</h5>
                    </div>
                  </div>
                  <div className="sunsetdiv d-flex gap-3 align-items">
                    <img src="../public/assets/weatherpics/moon.jpg" alt="" width="60px"/>
                    <div>
                      <h6 className="m-0">Sunset</h6>
                      <h5 className="m-0">{formatTime(weather.sys.sunset)}</h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rightRow rowThree d-flex flex-column gap-2">
              <h5 className="m-0">Today (Hourly)</h5>
              <div className="d-flex justify-content-between align-items-center">
                {forecast?.list?.slice(0,6).map((f, i) => (
                  <div key={i} className="todayTemp align-items-center justify-content-between">
                    <h6 className="m-0">{new Date(f.dt_txt).toLocaleTimeString([], { hour: '2-digit', minute:'2-digit' })}</h6>
                    <img src={`http://openweathermap.org/img/wn/${f.weather[0].icon}.png`} alt="" width="30px"/>
                    <h6 className="m-0">{Math.round(f.main.temp)} &deg;C</h6>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
