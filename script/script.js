let result = document.getElementById("result");
let searchBtn = document.getElementById("search-btn");

let url = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

const userInp = document.getElementById("user-inp").value;

fetch(url + "Big Mac")
  .then((response) => response.json())
  .then((data) => {
    const myMeal = data.meals[0];
    console.log(myMeal);

    let count = 1;
    let ingredients = [];

    for (let i in myMeal) {
      let ingredient = "";
      let measure = "";
      if (i.startsWith("strIngredient") && myMeal[i]) {
        ingredient = myMeal[i];
        measure = myMeal[`strMeasure` + count];
        count++;
        ingredients.push(`${measure} ${ingredient}`);
      }
    }
    // const div = document.createElement("div");
    // const h2 = document.createElement("h2");
    // h2.textContent = `${myMeal.strMeal}`;
    // div.setAttribute("class", "details");
    // div.appendChild(h2);
    // console.log(div);

    const html = `<img src=${myMeal.strMealThumb}>
            <div class="details">
                <h2> ${myMeal.strMeal}</h2>
                <h2> ${myMeal.strArea}</h2>
            </div>

            <div id='ingredient-con'></div>

            <div id="recipe">
                <button id="hide-recipe">❌</button>
                <pre id="instructions">${myMeal.strInstructions}</pre>
            </div>
            <button id="show-recipe">View Recipe</button>
    `;

    let ingredientCon = document.getElementById("ingredient-con");
    let parent = document.createElement("ul");
    let recipe = document.getElementById("recipe");
    let hideRecipe = document.getElementById("hide-recipe");
    let showRecipe = document.getElementById("show-recipe");

    ingredients.forEach((i) => {
      let child = document.createElement("li");
      child.innerText = i;
      parent.appendChild(child);
      ingredientCon.appendChild(parent);
    });
    console.log(html);

    result.innerHTML = html;
  });
