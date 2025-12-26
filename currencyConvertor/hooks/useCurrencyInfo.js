import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({})
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!currency) return

    fetch(`https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch currency data")
        return res.json()
      })
      .then((res) => {
        setData(res[currency])
      })
      .catch((err) => {
        console.error(err)
        setError(err.message)
        setData({})
      })
  }, [currency])

  return data
}

export default useCurrencyInfo;
