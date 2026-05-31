const SearchBar = ({
  searchTerm,
  setSearchTerm,
  region,
  setRegion,
}) => {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search countries..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />

      <select
        value={region}
        onChange={e => setRegion(e.target.value)}
      >
        <option value="">All Regions</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
    </div>
  )
}

export default SearchBar