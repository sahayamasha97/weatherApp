

async function findWeather(){
    const myAPiKey="508dd1531fd820b7c0af13806f4e9b63";
    const inputCity=document.getElementById("inputCity").value.trim();
    const outputResult=document.getElementById("outputResult");
    const weatherImg=document.getElementById("weatherImg");




    

 if (!inputCity) {
        outputResult.innerHTML =
            `
        <div class="bg-danger p-3 rounded">Please enter a city name</div>
        `
    }

outputResult.innerHTML=
`

<div class="spinner-border text-center text-primary"></div>

`

try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${inputCity}&appid=${myAPiKey}&units=metric`)

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        outputResult.innerHTML =
            `
<div class="row">

<div class="col-12 col-md-6">
<h4>${data.name}, ${data.sys.country}</h4>

<div class="row">
<div class="col-6">
<img src="${iconUrl}" class="img-fluid" />
</div>
<div class="col-6">
 <p class="my-3"> ${data.main.temp} °C°F</p>
</div>
        

</div>


       
</div>

<div class="col-12 col-md-6 text-light" style="border-left:2px solid white;">

<div class="mx-3">

 <p>${data.weather[0].main}${data.weather[0].description}</p>
        <p> Humidity: ${data.main.humidity}</p>
        <p> Wind Speed: ${data.wind.speed}</p>
</div>

</div>
</div>

        
       
        `
    } catch (err) {
        outputResult.innerHTML =
            `
        <div class="alert alert-danger">${err.message}</div>
        `
    }




}