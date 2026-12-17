function surpriseMe() {
  let places = ["Hunza Valley", "Badshahi Mosque", "Faisal Mosque", "Skardu", "Mohenjo-daro"];
  let number = Math.floor(Math.random() * places.length);
  document.getElementById("surpriseResult").textContent = "You could visit: " + places[number];
}
