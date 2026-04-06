const input = document.querySelector('#place');
const btnBuscar = document.querySelector('#btn-buscar');
const resultado = document.querySelector('#resultado');

btnBuscar.addEventListener('click', obtenerTiempo);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') obtenerTiempo();
});

async function obtenerTiempo() {
try {
    const ciudad = input.value;
    let response  = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=714ed98054b98abbd642bec32c608c7e&units=metric&lang=es`);
    if(!response.ok){
        throw new Error("HTTP Error: " + response.status);

    }
    const datos = await response.json();
    document.querySelector('#ciudad').textContent = datos.name;
    document.querySelector('#temperatura').textContent = datos.main.temp + '°C';
    document.querySelector('#descripcion').textContent = datos.weather[0].description;
    document.querySelector('#humedad').textContent = 'Humedad: ' + datos.main.humidity + '%';
    resultado.style.display = 'block';

} catch (error) {
    document.querySelector('#ciudad').textContent = 'Ciudad no encontrada';
  document.querySelector('#temperatura').textContent = '';
  document.querySelector('#descripcion').textContent = '';
  document.querySelector('#humedad').textContent = '';
  resultado.style.display = 'block';
}

}


