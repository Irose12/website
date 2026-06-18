export function renderCountries(countries){

const grid =
document.getElementById("countryGrid");

grid.innerHTML =
countries.map(country => `

<div
class="country-card"
data-name="${country.name}"
>

<img src="${country.flag}">

<div class="country-info">

<h3>${country.name}</h3>

<p>${country.region}</p>

<p>
👥 ${country.population.toLocaleString()}
</p>

</div>

</div>

`).join("");
}

export function renderCountryDetails(country){

document.getElementById(
"countryDetails"
).innerHTML = `

<h2>${country.name}</h2>

<img
src="${country.flag}"
style="width:100%;margin:15px 0;"
>

<p><b>Capital:</b> ${country.capital}</p>

<p><b>Region:</b> ${country.region}</p>

<p><b>Population:</b>
${country.population.toLocaleString()}
</p>

<p><b>Languages:</b>
${country.languages}
</p>

<p><b>Currency:</b>
${country.currency}
</p>

`;
}