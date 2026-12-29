import MapView, { Circle } from 'react-native-maps';
import { StyleSheet } from 'react-native';

import type { AreaMapProps } from './types';

// Mostra só a região aproximada: o endereço exato é enviado após a reserva.
export function AreaMap({ lat, lng, radius = 600, style }: AreaMapProps) {
  return (
    <MapView
      style={[styles.map, style]}
      initialRegion={{ latitude: lat, longitude: lng, latitudeDelta: 0.03, longitudeDelta: 0.03 }}
      scrollEnabled={false}
      zoomEnabled={false}
      rotateEnabled={false}
      pitchEnabled={false}
      toolbarEnabled={false}>
      <Circle
        center={{ latitude: lat, longitude: lng }}
        radius={radius}
        fillColor="rgba(0,166,126,0.18)"
        strokeColor="rgba(0,166,126,0.8)"
        strokeWidth={2}
      />
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
});
