import CountryCard from './CountryCard'

const CountryGrid = ({
  countries,
  loading,
  error,
}) => {
  if (loading) {
    return <h2>Loading countries...</h2>
  }

  if (error) {
    return <h2>{error}</h2>
  }

  if (countries.length === 0) {
    return <h2>No countries found</h2>
  }

  return (
    <div className="country-grid">
      {countries.map(country => (
        <CountryCard
          key={country.cca3}
          country={country}
        />
      ))}
    </div>
  )
}

export default CountryGrid