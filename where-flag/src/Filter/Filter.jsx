import { useEffect, useState } from "react"
import countries from "../data/countries.json"

function Filter({ isDay, setCountries }) {

    const [searching, setSearching] = useState("");
    const [continent, setContinent] = useState("All");

    useEffect(() => {
        setCountries(countries.filter((country) =>
            (continent === "All" || country.region === continent) &&
            country.translations.es.toLowerCase().includes(searching)
        ));
    }, [searching, continent, setCountries])


    return (
        <div className={isDay ? "filter-main-container light-mode-bckg" : "filter-main-container dark-mode-bckg"}>
            <div className="filter-container">
                <div className="filter-search">
                    <input type="text" name="text" onChange={(e) => setSearching(e.target.value.toLowerCase())} placeholder="Search" className={isDay ? "light-mode-text light-mode-elmnt" : "dark-mode-text dark-mode-elmnt"} />
                </div>
                <div className="filter-region">
                    <select value={continent} onChange={(e) => setContinent(e.target.value)} className={isDay ? " light-mode-text light-mode-elmnt" : "dark-mode-text dark-mode-elmnt"}>
                        <option value="" disabled>Filter by Region</option>
                        <option value="All">All Regions</option>
                        <option value="Africa">Africa</option>
                        <option value="Americas">Americas</option>
                        <option value="Asia">Asia</option>
                        <option value="Europe">Europe</option>
                        <option value="Oceania">Oceania</option>
                    </select>
                </div>
            </div>
        </div>
    )
}

export default Filter