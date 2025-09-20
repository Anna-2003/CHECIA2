// Fonction pour créer une carte
function Card(title, price, features) {
  const container = document.createElement('div');
  container.className = 'card';

  const h2 = document.createElement('h2');
  h2.className = 'title';
  h2.textContent = title;

  const p = document.createElement('p');
  p.className = 'price';
  p.textContent = price;

  const ul = document.createElement('ul');
  ul.className = 'features';
  features.forEach(feature => {
    const li = document.createElement('li');
    li.textContent = feature;
    ul.appendChild(li);
  });

  const button = document.createElement('button');
  button.className = 'btn';
  button.textContent = "Démarrer l'essai";

  container.appendChild(h2);
  container.appendChild(p);
  container.appendChild(ul);
  container.appendChild(button);

  return container;
}

// Données des cartes
const cardsData = [
  {
    title: "Forfait de base",
    price: "9,99 $/mois",
    features: ["1 Go de stockage", "Assistance de base", "Toutes les fonctionnalités principales"]
  },
  {
    title: "Forfait Pro",
    price: "19,99 $/mois",
    features: ["10 Go de stockage", "Assistance premium", "Toutes les fonctionnalités + extras"]
  },
  {
    title: "Forfait Premium",
    price: "29,99 $/mois",
    features: ["50 Go de stockage", "Support VIP", "Fonctionnalités avancées + bonus"]
  }
];

// Ajout des cartes dans le conteneur
const container = document.getElementById('cards-container');
cardsData.forEach(card => {
  container.appendChild(Card(card.title, card.price, card.features));
});
