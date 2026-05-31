const CountryInfo = ({country}) => {
  return (
    <div className="country-info">
      <img
        src={country.flags?.png}
        alt={country.name?.common}
        className="detail-flag"
      />

      <h1>{country.name?.common}</h1>

      <div className="detail-grid">
        <div>
          <strong>Official Name:</strong>
          <p>{country.name?.official}</p>
        </div>

        <div>
          <strong>Capital:</strong>
          <p>{country.capital?.[0] || 'N/A'}</p>
        </div>

        <div>
          <strong>Region:</strong>
          <p>{country.region}</p>
        </div>

        <div>
          <strong>Sub Region:</strong>
          <p>{country.subregion}</p>
        </div>

        <div>
          <strong>Population:</strong>
          <p>{country.population?.toLocaleString()}</p>
        </div>

        <div>
          <strong>Area:</strong>
          <p>
            {country.area?.toLocaleString()} km²
          </p>
        </div>

        <div>
          <strong>Languages:</strong>
          <p>
            {country.languages
              ? Object.values(
                  country.languages
                ).join(', ')
              : 'N/A'}
          </p>
        </div>

        <div>
          <strong>Currency:</strong>
          <p>
            {country.currencies
              ? Object.values(
                  country.currencies
                )
                  .map(item => item.name)
                  .join(', ')
              : 'N/A'}
          </p>
        </div>

        <div>
          <strong>Timezones:</strong>
          <p>
            {country.timezones?.join(', ')}
          </p>
        </div>
      </div>
    </div>
  )
}

export default CountryInfo