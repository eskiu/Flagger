import { useParams } from "react-router-dom"
import CountryDetail from "./CountryDetail"
import countries from "../data/countries.json"

function CountryDetailContainer({ isDay }) {

    const { name } = useParams()
    const country = countries.find((c) => c.name === name)

    return (
        <div className={isDay ? "country-main-container light-mode-text" : "country-main-container dark-mode-text"}>
            {country ? <CountryDetail country={country} isDay={isDay} /> : <p>Country not found</p>}
        </div>
    )
}
export default CountryDetailContainer