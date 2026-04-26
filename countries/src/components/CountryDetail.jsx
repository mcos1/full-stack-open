const CountryDetail = ({ country }) => {
    return (
        <div>
            <h1>{country.name.common}</h1>
            <p>capital {country.capital}</p>
            <p>area {country.area}</p>
            <h3>Languages</h3>
            <ul>
                {Object.values(country.languages).map(lang => (
                    <li key={lang}>{lang}</li>
                ))}
            </ul>
            <img 
                src={country.flags.png}
                alt={`Flag of ${country.name.common}`} width='150'
            />
        </div>
    )
}

export default CountryDetail