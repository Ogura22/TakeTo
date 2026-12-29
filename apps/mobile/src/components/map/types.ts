import type { StyleProp, ViewStyle } from 'react-native';

export type MapPin = { id: string; lat: number; lng: number; label: string };

export type ItemsMapProps = {
  pins: MapPin[];
  selectedId?: string | null;
  onSelect: (id: string | null) => void;
  style?: StyleProp<ViewStyle>;
};

export type AreaMapProps = {
  lat: number;
  lng: number;
  /** Raio do círculo de localização aproximada, em metros. */
  radius?: number;
  style?: StyleProp<ViewStyle>;
};

/** Enquadramento inicial que cobre todos os pinos (com folga). */
export function regionFor(pins: { lat: number; lng: number }[]) {
  if (pins.length === 0) {
    // Centro de Florianópolis.
    return { latitude: -27.6, longitude: -48.5, latitudeDelta: 0.2, longitudeDelta: 0.2 };
  }
  const lats = pins.map((p) => p.lat);
  const lngs = pins.map((p) => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  return {
    latitude: (minLat + maxLat) / 2,
    longitude: (minLng + maxLng) / 2,
    latitudeDelta: Math.max(0.03, (maxLat - minLat) * 1.6),
    longitudeDelta: Math.max(0.03, (maxLng - minLng) * 1.6),
  };
}
