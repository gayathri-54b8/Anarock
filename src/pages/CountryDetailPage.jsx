import {useEffect, useState} from 'react'
import {useParams} from 'react-router'

import Navbar from '../components/Layout/Navbar'
import CountryInfo from '../components/CountryDetail/CountryInfo'
import ActionButtons from '../components/CountryDetail/ActionButtons'

import {getCountryByCode} from '../api/countriesApi'

const CountryDetailPage = () => {
  const {code} = useParams()

  const [country, setCountry] =
    useState(null)

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState('')

  useEffect(() => {
    fetchCountry()
  }, [code])

  const fetchCountry = async () => {
    try {
      setLoading(true)

      const data =
        await getCountryByCode(code)

      setCountry(data)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <h2 className="center-text">
          Loading...
        </h2>
      </>
    )
  }

  if (error) {
    return (
      <>
        <Navbar />
        <h2 className="center-text">
          {error}
        </h2>
      </>
    )
  }

  return (
    <>
      <Navbar />

      <div className="country-detail-page">
        <CountryInfo country={country} />

        <ActionButtons
          country={country}
        />
      </div>
    </>
  )
}

export default CountryDetailPage