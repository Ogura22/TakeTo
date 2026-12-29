import 'leaflet/dist/leaflet.css';

import { Circle, MapContainer, TileLayer } from 'react-leaflet';
import { StyleSheet, View } from 'react-native';

import { colors } from '@/constants/theme';

import { OSM_ATTRIBUTION, OSM_TILES } from './items-map.web';
import type { AreaMapProps } from './types';

// Mostra só a região aproximada: o endereço exato é enviado após a reserva.
export function AreaMap({ lat, lng, radius = 600, style }: AreaMapProps) {
  return (
    <View style={[styles.wrap, style]}>
      <MapContainer
        center={[lat, lng]}
        zoom={14}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
        dragging={false}
        zoomControl={false}
        doubleClickZoom={false}>
        <TileLayer url={OSM_TILES} attribution={OSM_ATTRIBUTION} />
        <Circle
          center={[lat, lng]}
          radius={radius}
          pathOptions={{ color: colors.brand, fillColor: colors.brand, fillOpacity: 0.18, weight: 2 }}
        />
      </MapContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, overflow: 'hidden' },
});
