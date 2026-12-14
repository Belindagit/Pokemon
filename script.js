// =====================================================
//  CODE FOURNI : tu n'as pas besoin de le modifier
// =====================================================

// Le tableau qui contiendra les 151 premiers Pokémon.
// Chaque Pokémon est un objet :
// { id: 1, name: 'bulbasaur', image: 'https://…', types: 'grass, poison', attack: 49, ability: 'overgrow', height: 0.7, weight: 6.9 }
let pokemons;

const requetes = [];
for (let i = 1; i <= 151; i++) {
  requetes.push(
    fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then((res) => res.json()),
  );
}

Promise.all(requetes).then((resultats) => {
  pokemons = resultats.map((data) => ({
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    types: data.types.map((t) => t.type.name).join(", "),
    attack: data.stats[1].base_stat, // puissance d'attaque
    ability: data.abilities[0].ability.name, // nom de la capacité
    height: data.height / 10, // en mètres
    weight: data.weight / 10, // en kilogrammes
  }));

  afficherPokemons(pokemons);
});

// =====================================================
//  À TOI DE JOUER (suis les étapes du README)
// =====================================================

// Sélectionner le conteneur qui va accueillir la liste des pokémons
// (stocke-le dans une variable nommée pokedex : c'est le nom utilisé dans le README)

let pokedex = document.getElementById("pokedex");
console.log(pokedex);

// Cette fonction est appelée automatiquement quand les Pokémon sont chargés.
function afficherPokemons(pokemons) {
  // ÉTAPE 5 (tri) : on vide le conteneur pour éviter les doublons quand on trie
  pokedex.innerHTML = "";
  // ÉTAPE 1 : regarde dans la console (F12) ce que contient "pokemons"
  console.log(pokemons);

  // ÉTAPE 2 : affiche UNE carte, celle du premier Pokémon (pokemons[0])
  // On veut afficher son id - nom - image - type - attaque : - capacité :
  // Il faut également qu'elle ait un bouton de mise en favoris : <button class="favorite-btn">★</button>
  // -> Regarde bien style.css pour ajouter les classes adéquates

  // Le premier pokémon

  /* const pokemon = pokemons[0];
    console.log(pokemon);
  
    const carte = `<li class="card">
    <button class="favorite-btn">★</button>
    <p>#${pokemon.id}</p>
    <h2 class="card-title">${pokemon.name}</h2>
    <img class="card-image" src="${pokemon.image}" alt="${pokemon.name}">
    <p>${pokemon.types}</p>
    <p>Attaque : ${pokemon.attack}</p>
    <p>Capacité : ${pokemon.ability}</p>
  </li>`;
   */
  /*  pokedex.insertAdjacentHTML('afterbegin', carte); */

  // ÉTAPE 3 : remplace cette carte unique par une boucle forEach
  // pour afficher une carte par Pokémon

  pokemons.forEach(pokemon => {
    let classeFavori = '';
    if (getFavorites().includes(pokemon.id)) {
      classeFavori = 'is-favorite';
    }
    const carte = `<li class="card">
<button class="favorite-btn ${classeFavori}" data-id="${pokemon.id}">★</button>  <a href="pokemon.html?id=${pokemon.id}">
    <p>#${pokemon.id}</p>
    <h2 class="card-title">${pokemon.name}</h2>
    <img class="card-image" src="${pokemon.image}" alt="${pokemon.name}">
  </a>
  <p>${pokemon.types}</p>
  <p>Attaque : ${pokemon.attack}</p>
  <p>Capacité : ${pokemon.ability}</p>
</li>`;

    pokedex.insertAdjacentHTML('beforeend', carte);
  });

  console.log(pokemons);


  activerFavoris();

}

// ÉTAPE 6 : dans la carte, ajoute un lien <a href="pokemon.html?id=${pokemon.id}">
// vers la page du Pokémon (voir le README), puis écris pokemon.js


// ÉTAPE 4 (favoris) : une fois les cartes affichées, appelle activerFavoris() ici


// ÉTAPE 4 : clic sur l'étoile
function activerFavoris() {
  // 1. Récupère tous les boutons avec la classe "favorite-btn" en utilisant querySelectorAll pour que le résultat soit un tableau
  // ( -> si getElementByClassname il faut convertir en tableau avec Array.from())
  // 2. Pour chaque bouton, ajoute un addEventListener('click', ...)
  // 3. Dans la fonction, bascule la classe "is-favorite" avec classList.toggle(...)
  let boutons = document.querySelectorAll(".favorite-btn");
  console.log(boutons);

  boutons.forEach(bouton => {
    bouton.addEventListener("click", () => {
      bouton.classList.toggle("is-favorite");
      const idPokemon = Number(bouton.dataset.id);
      let favoris = getFavorites();

      if (favoris.includes(idPokemon)) {
        const position = favoris.indexOf(idPokemon); // où se trouve-t-il dans le tableau ?
        favoris.splice(position, 1); // on retire 1 élément à cette position
      } else {
        favoris.push(idPokemon);
      }
      saveFavorites(favoris);
    });

  });

}


// ÉTAPE 5 : tri
// Les 3 boutons existent déjà dans index.html (ids : tri-id, tri-nom, tri-attaque).
// Pour chacun : getElementById + addEventListener('click', ...)
// puis pokemons.sort(...) et afficherPokemons(pokemons)
//   - nom     : (a, b) => a.name.localeCompare(b.name)
//   - attaque : (a, b) => b.attack - a.attack   (les plus forts en premier)
//   - id      : à toi de trouver ! (c'est un nombre, comme l'attaque, mais dans l'ordre croissant)



const boutonNom = document.getElementById("tri-nom");
boutonNom.addEventListener("click", () => {
  pokemons.sort((a, b) => a.name.localeCompare(b.name));
  afficherPokemons(pokemons);
})

const boutonAttaque = document.getElementById("tri-attaque");
boutonAttaque.addEventListener("click", () => {
  pokemons.sort((a, b) => b.attack - a.attack);
  afficherPokemons(pokemons);
})

const boutonTri = document.getElementById("tri-id");
boutonTri.addEventListener("click", () => {
  pokemons.sort((a, b) => a.id - b.id);
  afficherPokemons(pokemons);
})


// BONUS
// Voir les favoris 

const boutonFavoris = document.getElementById("voir-favoris");

boutonFavoris.addEventListener("click", () => {
  const favoris = getFavorites ();
  const pokemonsFavoris = pokemons.filter((pokemon) => favoris.includes(pokemon.id));
  afficherPokemons(pokemonsFavoris);

    if (pokemonsFavoris.length === 0) {
    pokedex.innerHTML = '<li class="empty-message">Aucun favori pour le moment</li>';
  }

})

const boutonVoirTous = document.getElementById("voir-tous");
boutonVoirTous.addEventListener("click",() => {
  document.getElementById("tri-id").click();
})


const boutons = document.querySelectorAll('.sort-buttons button:not(#voir-tous)');

boutons.forEach((bouton) => {
    bouton.addEventListener('click', () => {
        boutons.forEach((b) => b.classList.remove('active'));
        bouton.classList.add('active');

        // "Voir tous" n'est visible que si "Voir les favoris" est sélectionné
        if (bouton.id === 'voir-favoris') {
            boutonVoirTous.hidden = false;   // on affiche "Voir tous"
        } else {
            boutonVoirTous.hidden = true;    // on le cache
        }
    });
});

document.getElementById('recherche').addEventListener('input', (event) => {
    const texte = event.target.value.toLowerCase();
    afficherPokemons(pokemons.filter((p) => p.name.includes(texte)));
});

document.getElementById("filter-type");addEventListener("change", () => {
const type = event.target.value;
  afficherPokemons(pokemons.filter((p) => p.types.includes(type)));
})