import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);      //setting initial value to null can also use an array of objects
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const abortCont = new AbortController();

    fetch(url, { signal: abortCont.signal })
      .then(res => {
        if (!res.ok) {
          throw Error('could not fetch the data for that resource');
        }
        return res.json();

      })
      .then(data => {
        console.log(data);
        setData(data);
        setIsPending(false);
        setError(null);
      })
      .catch(err => {
        if (err.name === 'AbortError') {
          console.log('Fetch Aborted');
        } else {
          setError(err.message);
          setIsPending(false);
        }
      });
    return () => abortCont.abort();
  }, [url]);
  return { Data: data, Load: isPending, Error: error };
}
export default useFetch;