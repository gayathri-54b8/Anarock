import {useContext} from 'react'
import {Link} from 'react-router'
import {BucketListContext} from '../../context/BucketListContext'

const VisitedList = () => {
  const {
    visited,
    removeVisited,
  } = useContext(BucketListContext)

  if (visited.length === 0) {
    return (
      <h3>
        No visited countries yet
      </h3>
    )
  }

  return (
    <div className="bucket-grid">
      {visited.map(country => (
        <div
          className="bucket-card"
          key={country.cca3}
        >
          <img
            src={country.flags?.png}
            alt={country.name?.common}
          />

          <h3>
            {country.name?.common}
          </h3>

          <p>
            {country.capital?.[0] ||
              'N/A'}
          </p>

          <div className="card-actions">
            <Link
              to={`/country/${country.cca3}`}
            >
              View
            </Link>

            <button
              onClick={() =>
                removeVisited(
                  country.cca3
                )
              }
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default VisitedList