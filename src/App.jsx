import { useState } from 'react'
import './App.css'
import WeatherResult from './Components/WeatherResult';

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if(city.trim() === "") return;

    setLoading(true);

    try{
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=b6e3933e6c2f4e6183a163138262407&q=${city}&aqi=no`
      )

      if(!response.ok){
        setError("Data not Found...");
        setWeather(null)
        return;
      }

      const data = await response.json()
    

      setWeather({
        city: data.location.name,
        temperature: `${data.current.temp_c} °C`,
        humidity: `${data.current.humidity} %`,
        wind: `${data.current.wind_kph} Km/h`,
        condition: data.current.condition.text
      });
    }
    catch(error){
      console.log(error)
    }
    finally{
      setLoading(false);
    }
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

        <button 
          onClick={handleSearch}
          disabled={loading}
        >{loading ? "Searching..." : "Search"}</button>
      </div>

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}
    
       {!error && !loading && weather === null && (
          <p>Search for a city to see weather...</p>
       )}

        {!loading && weather !== null && (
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
