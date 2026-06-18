export function renderRegions(countries) {

    const container = document.getElementById("regionsContainer");

    const regions = [
        { name: "Africa", icon: "🌍" },
        { name: "Americas", icon: "🌎" },
        { name: "Asia", icon: "🌏" },
        { name: "Europe", icon: "🌍" },
        { name: "Oceania", icon: "🌊" }
    ];

    container.innerHTML = regions.map(region => {

        const list = countries.filter(
            c => c.region === region.name
        );

        const population = list.reduce(
            (sum, c) => sum + (c.population || 0),
            0
        );

        return `
            <div
                class="region-card clickable-region"
                data-region="${region.name}"
            >
                <h2>${region.icon} ${region.name}</h2>

                <p>
                    Countries:
                    <strong>${list.length}</strong>
                </p>

                <p>
                    Population:
                    <strong>${population.toLocaleString()}</strong>
                </p>

                <small>Click to view countries</small>
            </div>
        `;
    }).join("");
}