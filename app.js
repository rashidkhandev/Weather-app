async function getData() {
  const apikey = localStorage.getItem('owm_api_key') || prompt('Enter your OpenWeatherMap API key');
  if (!apikey) return;
  localStorage.setItem('owm_api_key', apikey);

  const city = prompt('Enter your city name');
  if (!city) return;

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${encodeURIComponent(apikey)}&units=metric`
  );
  const data = await response.json();
  const weather = {
    city: data.name,
    main: data.main,
    description: data.weather?.[0]?.description,
    icon: data.weather?.[0]?.icon,
    temp: data.main?.temp,
    humidity: data.main?.humidity,
    wind: data.wind?.speed,
    clouds: data.clouds,
  };
  console.log(weather);
}

getData();
