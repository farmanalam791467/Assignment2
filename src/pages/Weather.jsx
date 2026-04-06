import { useState, useEffect } from 'react';
import './Pages.css';

const Weather = () => {
    const [weatherData, setWeatherData] = useState(null);
    const [locationName, setLocationName] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchWeatherByCoords = async (latitude, longitude, overrideName = null) => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
            if (!res.ok) throw new Error("Failed to fetch weather data");
            const data = await res.json();
            setWeatherData(data.current_weather);

            if (overrideName) {
                setLocationName(overrideName);
            } else {
                try {
                    const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    const geoData = await geoRes.json();
                    
                    if (geoData && geoData.address) {
                        const addr = geoData.address;
                        const exactCity = addr.city || addr.town || addr.village || addr.suburb || addr.county || "Unknown Location";
                        const stateOrCountry = addr.state || addr.country || "";
                        setLocationName(stateOrCountry ? `${exactCity}, ${stateOrCountry}` : exactCity);
                    } else {
                        setLocationName("Unknown Location");
                    }
                } catch (geoErr) {
                    console.warn("Failed to fetch location name", geoErr);
                    setLocationName("Your Location");
                }
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
                },
                (err) => {
                    console.warn("Geolocation warning:", err);
                    fetchWeatherByCoords(28.61, 77.21, "New Delhi, India");
                }
            );
        } else {
            fetchWeatherByCoords(28.61, 77.21, "New Delhi, India");
        }
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchQuery)}&count=1&language=en&format=json`);
            if (!res.ok) throw new Error("Failed to search city");
            const data = await res.json();
            if (data.results && data.results.length > 0) {
                const { latitude, longitude, name, admin1, country } = data.results[0];
                const locName = [name, admin1, country].filter(Boolean).join(", ");
                await fetchWeatherByCoords(latitude, longitude, locName);
            } else {
                setError("City not found. Please try another search.");
                setLoading(false);
            }
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    return (
        <div className="page-container weather-page">
            <h1 className="page-title">Current Weather</h1>
            <p className="weather-subtitle">Live real-time weather for your location or search</p>

            <form onSubmit={handleSearch} style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px', gap: '10px' }}>
                <input 
                    type="text" 
                    placeholder="Search for a city..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', outline: 'none', width: '100%', maxWidth: '300px' }}
                />
                <button type="submit" style={{ padding: '10px 20px', borderRadius: '5px', border: 'none', backgroundColor: '#007bff', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}>
                    Search
                </button>
            </form>

            <div className="weather-card-container">
                {loading && <div className="loader"></div>}
                {error && <p className="error-text">{error}</p>}
                {weatherData && !loading && !error && (
                    <div className="weather-card">
                        {locationName && <h2 className="location-name" style={{ textAlign: 'center', margin: '0 0 10px 0', fontSize: '1.5rem', color: '#333' }}>{locationName}</h2>}
                        <div className="weather-temp">
                            {weatherData.temperature}°C
                        </div>
                        <div className="weather-details">
                            <p><span>Wind Speed:</span> {weatherData.windspeed} km/h</p>
                            <p><span>Wind Direction:</span> {weatherData.winddirection}°</p>
                            <p className="weather-time">As of: {new Date(weatherData.time).toLocaleString()}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Weather;
