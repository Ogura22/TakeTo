import MapView, { Marker } from 'react-native-maps';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

import { regionFor, type ItemsMapProps } from './types';

// iOS e Android: react-native-maps (Apple Maps / Google Maps).
// A versão web está em items-map.web.tsx (Leaflet + OpenStreetMap).
export function ItemsMap({ pins, selectedId, onSelect, center, style }: ItemsMapProps) {
  return (
    <MapView
      style={[styles.map, style]}
      initialRegion={regionFor(pins, center)}
      onPress={() => onSelect(null)}
      showsUserLocation={false}
      toolbarEnabled={false}>
      {pins.map((p) => {
        const on = p.id === selectedId;
        return (
          <Marker
            key={p.id}
            coordinate={{ latitude: p.lat, longitude: p.lng }}
            onPress={(e) => {
              e.stopPropagation();
              onSelect(p.id);
            }}
            tracksViewChanges={false}>
            <View style={[styles.pin, on && styles.pinOn]}>
              <Text style={[styles.pinText, on && styles.pinTextOn]}>{p.label}</Text>
            </View>
          </Marker>
        );
      })}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
  pin: {
    backgroundColor: colors.surface,
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pinOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  pinText: { fontSize: 12, fontWeight: '700', color: colors.text },
  pinTextOn: { color: '#fff' },
});
