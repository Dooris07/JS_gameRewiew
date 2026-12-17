import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap';
import'./style.css';



class Game {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}




async function betoltes(){
  const res = await fetch('http://localhost:3000/games');
  const adat = await res.json();

  /**@type Movie*/
  let games = adat.map(a => new Game(a.name, a.rating))

  for (let index = 0; index < games.length; index++) {
    const element = games[index];
    Display(element);
  }

}
betoltes();


/**@param {Game} games */

function Display(games){
    const col = document.createElement("div");
    const outerDiv = document.createElement("div");
    const innerDiv = document.createElement("div");
    const name =  document.createElement("h5");
    const rating = document.createElement("p");

    
    innerDiv.appendChild(name);
    innerDiv.appendChild(rating);
    outerDiv.appendChild(innerDiv);
 

    outerDiv.classList.add('card')
    name.classList.add('card-title')
    rating.classList.add('card-text')
    innerDiv.classList.add('card-body')
    col.classList.add('col-12', 'col-md-6', 'col-lg-4')

    const kerekitett = Math.round(games.rating)

    switch (kerekitett) {
      case 1:
        rating.textContent = "⭐";
        break;

      case 2:
        rating.textContent = "⭐⭐";
        break;

      case 3:
        rating.textContent = "⭐⭐⭐";
        break;

      case 4:
        rating.textContent = "⭐⭐⭐⭐";
        break;

      case 5:
        rating.textContent = "⭐⭐⭐⭐⭐";
        break;

      default:
        break;
    }

    name.textContent = games.name;

    col.appendChild(outerDiv);
    document.getElementById("row").appendChild(col);

}