import { useState, useEffect } from 'react'
import Loading from "./components/Loading"

const API_URL = "https://official-joke-api.appspot.com/random_joke";

function App() {

  const [ jokes, setJokes ] = useState("");
  const [ loading, setLoading ] = useState(true);
  
  const fetchJokes = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setJokes(`${data.setup} 😂 ${data.punchline}`);
      console.log(data);
    } catch (error) {
      setJokes("Couldn't fetch a joke right now!");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchJokes()
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-400 to-purple-600 text-white p-6">
      <div className="bg-white/20 backdrop-blur-md rounded-2xl shadow-xl p-8 max-w-md text-center">
        { loading ? (
          <Loading />
          ) : (

          <div>
            <p className="text-lg mb-6">{jokes}</p>
            <button
              onClick={fetchJokes}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-4 rounded-lg transition-all duration-300 cursor-pointer"
            >Another Joke</button>
          </div>
          ) }
      </div>
    </div>
  )
}

export default App;