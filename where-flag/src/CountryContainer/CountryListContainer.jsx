import { useState } from "react"
import CountryList from "./CountryList"
import Filter from "../Filter/Filter"
import allCountries from "../data/countries.json"

function CountryListContainer({ isDay }) {
    const [countries, setCountries] = useState(allCountries);

    return (
        <>
            <Filter isDay={isDay} countries={countries} setCountries={setCountries} />
            <div className="flag-container">
                <CountryList countries={countries} isDay={isDay} />
            </div>
        </>
    )
}
export default CountryListContainer