const API_KEY = "5f6a2324d4b0c3c2403da765d99e189c";

async function getMeteo() {
  const ville = document.getElementById("ville").value.trim();

  if (!ville) {
    document.getElementById("resultat").innerHTML =
      '<p style="color:red">Veuillez entrer une ville.</p>';
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${ville}&appid=${API_KEY}&units=metric&lang=fr`;

  try {
    // 1. Envoi de la requête
    const response = await fetch(url);

    // 2. Vérification de la réponse
    if (!response.ok) {
      throw new Error("Ville introuvable !");
    }

    // 3. Conversion en JSON
    const data = await response.json();

    // 4. Affichage des données
    document.getElementById("resultat").innerHTML = `
      <h2>${data.name}</h2>
      <p>🌡️ Température : ${data.main.temp}°C</p>
      <p>☁️ Ciel : ${data.weather[0].description}</p>
      <p>💧 Humidité : ${data.main.humidity}%</p>
    `;

  } catch (error) {
    document.getElementById("resultat").innerHTML = `<p style="color:red">${error.message}</p>`;
  }
}