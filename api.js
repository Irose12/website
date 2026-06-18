const BASE_URL = "https://restcountries.com/v3.1";

export async function getCountries() {

const response =
await fetch(
`${BASE_URL}/all?fields=name,population,region,flags,capital,languages,currencies`
);

return await response.json();
}