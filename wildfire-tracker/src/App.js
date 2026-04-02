import { useState, useEffect } from 'react'
import Loader from './components/Loader'
import Map from './components/Map'
import Header from './components/Header'

function App() {
  const [eventData, setEventData] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true)
      try {
        const res = await fetch('https://eonet.gsfc.nasa.gov/api/v2.1/events')
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`)
        const { events } = await res.json()
        setEventData(events)
      } catch (error) {
        console.error("NASA API is currently down or unreachable:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  return (
    <div>
      <Header />
      { !loading ? <Map eventData={eventData} /> : <Loader /> }
    </div>
  );
}

export default App;
