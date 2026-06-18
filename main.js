async function loadCountries() {
    try {
        console.log("loading started");

        loading.classList.remove("hidden");

        const data = await getCountries();

        console.log("countries received:", data.length);

        allCountries = data.map(c => ({
            name: c.name.common,
            population: c.population,
            region: c.region,
            flag: c.flags.png,
            capital: c.capital?.[0] || "N/A",
            languages: Object.values(c.languages || {}).join(", "),
            currency: Object.values(c.currencies || {})[0]?.name || "N/A"
        }));

        console.log("mapped countries:", allCountries.length);

        updateStats(allCountries);
        console.log("stats updated");

        renderCountries(allCountries);
        console.log("countries rendered");

        renderRegions(allCountries);
        console.log("regions rendered");
document.addEventListener("click", (e) => {

    const card = e.target.closest(".clickable-region");

    if (!card) return;

    const region = card.dataset.region;

    const regionCountries = allCountries.filter(
        c => c.region === region
    );

    document.getElementById(
        "selectedRegionTitle"
    ).textContent = `${region} Countries`;

    document.getElementById(
        "regionCountriesSection"
    ).classList.remove("hidden");

    document.getElementById(
        "regionCountries"
    ).innerHTML = regionCountries.map(country => `
        <div class="country-card">
            <img src="${country.flag}" alt="${country.name}">
            <div class="country-info">
                <h3>${country.name}</h3>
                <p>Capital: ${country.capital}</p>
                <p>Population: ${country.population.toLocaleString()}</p>
            </div>
        </div>
    `).join("");

});
    } catch (e) {
        console.error("ERROR:", e);

        error.classList.remove("hidden");

    } finally {
        loading.classList.add("hidden");
    }
}