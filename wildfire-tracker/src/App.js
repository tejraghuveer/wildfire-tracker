import { useState, useEffect } from 'react'
import Loader from './components/Loader'
import Map from './components/Map'
import Header from './components/Header'

function App() {
  const [eventData, setEventData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('https://eonet.gsfc.nasa.gov/api/v2.1/events')
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`)
        const { events } = await res.json()
        setEventData(events)
      } catch (error) {
        console.error("NASA API is currently down or unreachable:", error)
        setError('Could not load wildfire data from the NASA EONET API. Check your connection and refresh the page to try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  return (
    <div>
      <Header />
      {loading ? (
        <Loader />
      ) : error ? (
        <p role="alert" style={{ padding: '1rem', textAlign: 'center' }}>{error}</p>
      ) : (
        <Map eventData={eventData} />
      )}
    </div>
  );
}

export default App;
