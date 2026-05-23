import { loadScript, GoogleMap } from "@react-google-maps/api";


const container = {
    width: "100%", height: "400px"
};

const center = {
    lat: 40.7128, 
    lng: -74.0060
};

function MyMap() {
    return (
        <LoadScript googleMapsApiKey="YOUR_API_KEY">
            <GoogleMap
                mapContainerStyle={containerStyle}
                center={center}
                zoom={10}
            >
                {/* Map components go here */}
            </GoogleMap>
        </LoadScript>
    );
}

export default MyMap;
