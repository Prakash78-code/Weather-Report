const btn = document.querySelector("#loadWeather")
const container = document.querySelector("#weatherContainer")
const loader = document.querySelector("#loader")
const errorText = document.querySelector("#error")

const cities = [
{name:"Delhi",lat:28.61,lon:77.20},
{name:"Mumbai",lat:19.07,lon:72.87},
{name:"Bangalore",lat:12.97,lon:77.59},
{name:"Prayagraj",lat:25.45,lon:81.84},
{name:"Jammu",lat:32.73,lon:74.87},
{name:"Bhopal",lat:23.25,lon:77.41},
{name:"Kerala",lat:10.85,lon:76.27},
{name:"Ahmedabad",lat:23.02,lon:72.57},
{name:"Assam",lat:26.20,lon:92.93},
{name:"Andhra Pradesh",lat:15.91,lon:79.74},
{name:"Bihar",lat:25.09,lon:85.31},
{name:"Tripura",lat:23.94,lon:91.99},
{name:"West Bengal",lat:22.98,lon:87.85},
{name:"Manipur",lat:24.66,lon:93.90},
{name:"Nagaland",lat:26.15,lon:94.56},
{name:"Meghalaya",lat:25.47,lon:91.36},
{name:"Jharkhand",lat:23.61,lon:85.27}
]
btn.addEventListener("click",loadWeather)

function getWeatherEmoji(code){

if(code === 0) return "☀️ Clear"
if(code <=3) return "🌤 Partly Cloudy"
if(code <=48) return "☁️ Cloudy"
if(code <=67) return "🌧 Rain"
if(code <=77) return "🌨 Snow"
if(code <=99) return "⛈ Storm"

return "❓"
}

async function fetchCityWeather(city){

const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`

const res = await fetch(url)

if(!res.ok){
throw new Error("API Error")
}

const data = await res.json()

return {
name: city.name,
temp: data.current_weather.temperature,
code: data.current_weather.weathercode
}

}

async function loadWeather(){

container.innerHTML=""
errorText.innerText=""

loader.classList.remove("hidden")

try{

const promises = cities.map(city => fetchCityWeather(city))

const results = await Promise.all(promises)

results.forEach(city=>{
createCard(city)
})

}catch(err){

errorText.innerText="⚠ Failed to load weather data"

}

loader.classList.add("hidden")

}

function createCard(city){

const card = document.createElement("div")

card.className="card"

card.innerHTML=`

<h2>${city.name}</h2>

<div class="temp">${city.temp}°C</div>

<div class="condition">${getWeatherEmoji(city.code)}</div>

`

container.appendChild(card)

}