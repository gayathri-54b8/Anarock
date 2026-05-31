import {useState} from 'react'

import Navbar from '../components/Layout/Navbar'
import SearchBar from '../components/Explore/SearchBar'
import CountryGrid from '../components/Explore/CountryGrid'

import useCountries from '../hooks/useCountries'

const ExplorePage = () => {
  const {countries, loading, error} =
    useCountries()

  const [searchTerm, setSearchTerm] =
    useState('')

  const [region, setRegion] = useState('')

  const filteredCountries = countries.filter(
    country => {
      const matchesSearch =
        country.name?.common
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase())

      const matchesRegion =
        region === ''
          ? true
          : country.region === region

      return matchesSearch && matchesRegion
    }
  )

  return (
    <>
      <Navbar />

      <div className="explore-page">
        <h1>Explore Countries</h1>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          region={region}
          setRegion={setRegion}
        />

        <CountryGrid
          countries={filteredCountries}
          loading={loading}
          error={error}
        />
      </div>
    </>
  )
}

export default ExplorePage