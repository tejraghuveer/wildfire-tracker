import { Marker } from 'react-leaflet'
import L from 'leaflet'
import { renderToStaticMarkup } from 'react-dom/server'
import { Icon } from '@iconify/react'
import locationIcon from '@iconify/icons-mdi/fire-alert'

const fireIconHtml = renderToStaticMarkup(
  <div className="location-marker">
    <Icon icon={locationIcon} className="location-icon" />
  </div>
);

const customMarkerIcon = new L.divIcon({
  html: fireIconHtml,
  className: 'custom-leaflet-icon',
  iconSize: [32, 32],
  iconAnchor: [16, 32]
});

const LocationMarker = ({ lat, lng, onClick }) => {
    return (
        <Marker 
          position={[lat, lng]} 
          icon={customMarkerIcon} 
          eventHandlers={{ click: onClick }}
        />
    )
}

export default LocationMarker
