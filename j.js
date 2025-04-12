let input = document.getElementById('cityname');
let searchbtn = document.getElementById('searchbtn');
let cityNameElement = document.getElementById('city');
let temp = document.getElementById('temp');
let description = document.getElementById('description');
let humidity = document.getElementById('humidity');
let wind = document.getElementById('wind');
let weatherIcon = document.getElementById('weather-icon');

// Yahan apni OpenWeatherMap API key dalein
const apiKey = '3ba0e5eedae49070b51c85ad8c30def0';

const apicall = async (cityName) => {
    // Pehle se existing data ko clear karein
    cityNameElement.textContent = '';
    temp.textContent = '';
    description.textContent = '';
    humidity.textContent = '';
    wind.textContent = '';
    weatherIcon.src = '';

    let api = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${apiKey}&units=metric`;
    try {
        const response = await fetch(api);
        const data = await response.json();

        if (data.cod === '404') {
            cityNameElement.textContent = 'City not found';
            return;
        }

        cityNameElement.textContent = `Weather in ${data.name}, ${data.sys.country}`;
        temp.textContent = `${data.main.temp}°C`;
        description.textContent = `${data.weather[0].description}`;
        humidity.textContent = `Humidity: ${data.main.humidity}%`;
        wind.textContent = `Wind Speed: ${data.wind.speed} km/h`;

        const iconCode = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}.png`;
        weatherIcon.src = iconUrl;

    } catch (error) {
        console.log('Error fetching data', error);
        cityNameElement.textContent = 'Error fetching data';
    }
};

searchbtn.addEventListener('click', () => {
    let cityname = input.value.trim();
    if (cityname) {
        apicall(cityname);
        input.value = '';
        input.focus();
    } else {
        alert('Please enter a city name');
    }
});
