import 'leaflet/dist/leaflet.css';

import L from 'leaflet';
import { useMemo } from 'react';
import { MapContainer, Marker, TileLayer, useMapEvents } from 'react-leaflet';
import { StyleSheet, View } from 'react-native';

import { colors } from '@/constants/theme';

import { regionFor, type ItemsMapProps } from './types';

// Web: Leaflet com mapa do OpenStreetMap (grátis, sem chave). Para produção
// com muito acesso, trocar o TileLayer por um provedor pago (MapTiler/Mapbox).

export const OSM_TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
export const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

function pinIcon(label: string, on: boolean) {
  const bg = on ? colors.ink : colors.surface;
  const fg = on ? '#fff' : colors.text;
  const border = on ? colors.ink : colors.border;
  return L.divIcon({
    className: '',
    iconSize: undefined,
    html: `<div style="transform:translate(-50%,-50%);display:inline-block;white-space:nowrap;background:${bg};color:${fg};border:1px solid ${border};border-radius:999px;padding:5px 10px;font:700 12px system-ui,sans-serif;box-shadow:0 2px 6px rgba(15,23,42,.18);cursor:pointer">${label}</div>`,
  });
}

/** Clique no mapa fora de um pino tira a seleção. */
function ClickAway({ onClick }: { onClick: () => void }) {
  useMapEvents({ click: onClick });
  return null;
}

export function ItemsMap({ pins, selectedId, onSelect, center, style }: ItemsMapProps) {
  const region = useMemo(() => regionFor(pins, center), [pins, center]);
  const bounds = useMemo(
    () =>
      L.latLngBounds(
        [region.latitude - region.latitudeDelta / 2, region.longitude - region.longitudeDelta / 2],
        [region.latitude + region.latitudeDelta / 2, region.longitude + region.longitudeDelta / 2],
      ),
    [region],
  );

  return (
    <View style={[styles.wrap, style]}>
      <MapContainer
        bounds={bounds}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom>
        <TileLayer url={OSM_TILES} attribution={OSM_ATTRIBUTION} />
        <ClickAway onClick={() => onSelect(null)} />
        {pins.map((p) => (
          <Marker
            key={`${p.id}-${p.id === selectedId}`}
            position={[p.lat, p.lng]}
            icon={pinIcon(p.label, p.id === selectedId)}
            zIndexOffset={p.id === selectedId ? 1000 : 0}
            eventHandlers={{ click: () => onSelect(p.id) }}
          />
        ))}
      </MapContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, overflow: 'hidden' },
});
