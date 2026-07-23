import { useState } from 'react'
import './App.css'
import WeatherResult from './Components/WeatherResult';

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const handleSearch = () => {
    setWeather({
      city: "Delhi",
      temperature: "34°C",
      humidity: "65%",
      wind: "12 km/h",
      condition: "Clear Sky"
    });
  }

  return(
    <div className='container'>
      <h1>Weather App</h1>

      <div className="search-form">
        <div className="input-grp">
          <label>Enter City</label>

          <input 
            type="text"
            placeholder='Enter City...'
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>

        <button onClick={handleSearch}>Search</button>
      </div>
    
       {weather === null && (
          <p>Search for a city to see weather...</p>
        )}

        {
          weather !== null && (
            <WeatherResult
              city={weather.city}
              temperature={weather.temperature}
              humidity={weather.humidity}
              wind={weather.wind}
              condition={weather.condition}
            />
          )}

    </div>
  );
}

export default App
