import { useState } from 'react'
import './App.css'
import WeatherResult from './Components/WeatherResult';

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if(city.trim() === "") {
      setError("Please enter a city name.")
      return
    };

    setError("")
    setLoading(true);
    setWeather(null)

    try{
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=1bc88ba872c9333dde3234422061be9b&units=metric`
      );


      if(!response.ok){
        const errorData = await response.json()
        setError(errorData.error.message);
        setWeather(null)
        return;
      }

      const data = await response.json()

    
      setWeather({
        city: data.name,
        temperature: `${data.main.temp} °C`,
        humidity: `${data.main.humidity} %`,
        wind: `${data.wind.speed} m/s`,
        condition: data.weather[0].description,
      });
    }
    catch(error){
      setError(errorData.message)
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
          <label>Enter City:</label>

          <input 
            type="text"
            placeholder='Enter City...'
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if(e.key === "Enter"){
                handleSearch();
              }
            }}
          />
        </div>

        <button 
          className='search-btn'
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
