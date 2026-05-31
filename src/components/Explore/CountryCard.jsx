import {Link} from 'react-router'

const CountryCard = ({country}) => {
  return (
    <Link
      to={`/country/${country.cca3}`}
      className="country-card-link"
    >
      <div className="country-card">
        <img
          src={country.flags?.png}
          alt={country.name?.common}
        />

        <div className="country-content">
          <h3>{country.name?.common}</h3>

          <p>
            <strong>Capital:</strong>{' '}
            {country.capital?.[0] || 'N/A'}
          </p>

          <p>
            <strong>Region:</strong> {country.region}
          </p>

          <p>
            <strong>Population:</strong>{' '}
            {country.population?.toLocaleString()}
          </p>
        </div>
      </div>
    </Link>
  )
}

export default CountryCard