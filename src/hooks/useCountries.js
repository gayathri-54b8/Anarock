import { useEffect, useState } from "react";
import { getAllCountries } from "../api/countriesApi";

const useCountries = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    try {
      setLoading(true);

      const data = await getAllCountries();

      setCountries(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    countries,
    loading,
    error,
  };
};

export default useCountries;