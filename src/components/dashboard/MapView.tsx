import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapView() {
  // Example: Center on India
  const position: [number, number] = [20.5937, 78.9629];
  return (
    <div style={{ height: 400, width: "100%" }}>
      <MapContainer center={position} zoom={5} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>
            Example marker (India center)
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
