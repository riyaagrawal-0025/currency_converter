import { useEffect, useState } from "react";

function useCurrencyInfo(baseCurrency) {
  const [data, setData] = useState({});

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          `https://api.exchangerate-api.com/v4/latest/${baseCurrency.toUpperCase()}`
        );
        const json = await response.json();
        console.log("Fetched:", json);
        setData(json.rates || {});
      } catch (error) {
        console.error("Error fetching exchange rates:", error);
        setData({});
      }
    }

    fetchData();
  }, [baseCurrency]);

  return data;
}

export default useCurrencyInfo;
