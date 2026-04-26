import { useState, useEffect } from 'react'
import './App.css'
import countryService from './services/country'
import CountryDetail from './components/CountryDetail'

function App() {
  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    countryService
      .getAll()
      .then(initialCountries => {
        setCountries(initialCountries)
        console.log(initialCountries)
      })
  }, [])

  const handleSearchChange = (e) => {
    setSearch(e.target.value)
  }

  const filteredCountries = countries.filter(country =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      Find Countries <input value={search} onChange={handleSearchChange} />
      {filteredCountries.length > 10 ? (
        <p>Too many matches, specify further please</p>
      ) : filteredCountries.length === 1 ? (
        <CountryDetail country={filteredCountries[0]} />
      ) : (
        filteredCountries.map(country => (
          <div key={country.cca3}>
            {country.name.common}
            <button onClick={() => setSearch(country.name.common)}>
              show
            </button>
          </div>
        ))
      )}
    </div>
  )
}

export default App
