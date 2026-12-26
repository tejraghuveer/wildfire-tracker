# Wildfire Tracker

A small React app that plots current wildfire events on a map using live
data from NASA's Earth Observatory Natural Event Tracker (EONET) API.

## How it works

- On load, the app fetches natural events from the
  [NASA EONET API](https://eonet.gsfc.nasa.gov/api/v2.1/events).
- Events in the wildfire category are shown as markers on a
  [Leaflet](https://leafletjs.com/) map with OpenStreetMap tiles.
- Clicking a marker shows the event's title in an info box.
- If the NASA API is unreachable, the app shows an error message instead
  of an empty map.

## Tech stack

- React (Create React App)
- react-leaflet + Leaflet for the map
- NASA EONET API for event data (no API key needed)

## Run locally

The React app lives in the `wildfire-tracker/` folder:

```bash
cd wildfire-tracker
npm install
npm start
```

Then open http://localhost:3000 in your browser.

## Project structure

```
wildfire-tracker/
  public/          static assets and index.html
  src/
    App.js         fetches EONET events, handles loading/error state
    components/
      Header.js          page header
      Loader.js          loading spinner
      Map.js             Leaflet map + wildfire markers
      LocationMarker.js  single fire marker
      LocationInfoBox.js event title popup
```

## Notes

- This is a learning project. Event data comes entirely from NASA EONET;
  marker positions use the first geometry reported for each event.
