const URL =
  "https://restcountries.com/v3.1/all?fields=name,flags,cca3,capital,population,region,subregion";

export const getAllCountries = async () => {
  const response = await fetch(URL);

  if (!response.ok) {
    throw new Error("Failed to fetch countries");
  }

  return response.json();
};

export const getCountryByCode =
  async code => {
    const response = await fetch(
      `https://restcountries.com/v3.1/alpha/${code}?fields=name,flags,capital,region,subregion,population,area,languages,currencies,timezones,cca3`
    )

    if (!response.ok) {
      throw new Error(
        'Failed to fetch country'
      )
    }

    return response.json()
  }