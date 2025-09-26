import { useState, useEffect } from "react";

export const useFetch = (apiPath,queryTerm="") => {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/${apiPath}?api_key=${process.env.REACT_APP_API_KEY}&query=${queryTerm}`
        );
        const json = await response.json();
        console.log("Fetched:", json); // 👀 debug what comes back
        setData(json.results || []); // ✅ fallback to [] if results missing
      } catch (error) {
        console.error("Error fetching:", error);
        setData([]);
      }
    }
    fetchData();
  }, [apiPath]);

  return { data };
};
