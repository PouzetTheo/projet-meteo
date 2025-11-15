//liée les fichiers
async function getConfig() {
    const response = await fetch('conf.json');
    return await response.json();
    //API open-meteo
}

    async function getMeteo(lat, lon) {
   const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m&temperature_unit=celsius&windspeed_unit=kmh&timezone=Europe/Paris`;
    const response = await fetch(url);
    return await response.json();
    }
//config de l'api 
    async function afficherMeteo() {
    const config = await getConfig();
    const data = await getMeteo(config.latitude, config.longitude);
//assigner mes id 
    document.getElementById('ville').textContent = config.ville;
    document.getElementById('temperature').textContent = data.current_weather.temperature;
    document.getElementById('vent').textContent = data.current_weather.windspeed;
    document.getElementById('conditions').textContent = weatherCodes[data.current_weather.weathercode] || "Inconnu";
   const humidite = data.hourly.relativehumidity_2m[0]; 
    document.getElementById('humidite').textContent = humidite;
    document.getElementById('maj').textContent = `Dernière mise à jour : ${new Date().toLocaleTimeString()}`;
}
//const trouver sur Open-meteo
const weatherCodes = {
    0: "Ciel clair",
    1: "Principalement clair",
    2: "Partiellement nuageux",
    3: "Couvert",
    45: "Brouillard",
    48: "Brouillard givrant",
    51: "Bruine légère",
    53: "Bruine modérée",
    55: "Bruine dense",
    56: "Bruine verglaçante légère",
    57: "Bruine verglaçante dense",
    61: "Pluie faible",
    63: "Pluie modérée",
    65: "Pluie forte",
    66: "Pluie verglaçante légère",
    67: "Pluie verglaçante forte",
    71: "Chute de neige faible",
    73: "Chute de neige modérée",
    75: "Chute de neige forte",
    77: "Grains de neige",
    80: "Averses légères",
    81: "Averses modérées",
    82: "Averses fortes",
    85: "Averses de neige légères",
    86: "Averses de neige fortes",
    95: "Orage",
    96: "Orage avec grêle légère",
    99: "Orage avec grêle forte"
};
afficherMeteo();
setInterval(afficherMeteo, 3600000); 