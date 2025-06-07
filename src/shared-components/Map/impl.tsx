'use client';

import { useEffect, useState } from 'react';
import { TileLayer , MapContainer, Marker, Popup  } from 'react-leaflet'
import L from 'leaflet';
import markerIconURL from '../../assets/marker.png';
import { MapProps } from './types';
import 'leaflet/dist/leaflet.css';
import './styles.sass';

const markerIcon = new L.Icon({
    iconUrl: markerIconURL.src,
    iconSize: [25, 35],
    iconAnchor: [5, 30]
});

export function Map({
    latitude,
    longitude,
    locationName,
}: MapProps) {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);
    return (isMounted &&
        <MapContainer center={[latitude, longitude]} zoom={12} scrollWheelZoom={false}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker icon={markerIcon} position={[latitude, longitude]}>
                {locationName !== '' && <Popup>{locationName}</Popup>}
            </Marker>
        </MapContainer>
    );
}
