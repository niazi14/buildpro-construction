import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapBox() {
  return (
    <MapContainer
      center={[31.5204, 74.3587]}
      zoom={15}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <Marker position={[31.5204, 74.3587]}>
        <Popup>123 Construction Ave</Popup>
      </Marker>
    </MapContainer>
  );
}
