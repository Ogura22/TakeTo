import { formatDateRange, getCity } from '@taketo/shared';
import { Link, router, usePathname, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { CityPicker } from '@/components/city-picker';
import { Icon, type IconName } from '@/components/icon';
import { DEMO } from '@/constants/demo';
import { useStore } from '@/data/store';
import { colors, radius, shadow } from '@/constants/theme';
import { MAX_CONTENT_WIDTH, PAGE_PADDING } from '@/hooks/use-responsive';
import { HOME } from '@/lib/routes';
import { soon } from '@/lib/soon';

const LINKS: { href: Href; path: string; label: string; icon: IconName }[] = [
  { href: '/salvos', path: '/salvos', label: 'Salvos', icon: 'heart' },
  { href: '/reservas', path: '/reservas', label: 'Reservas', icon: 'calendar' },
  { href: '/mensagens', path: '/mensagens', label: 'Mensagens', icon: 'chat' },
];

function SearchSegment({
  label,
  value,
  last,
  onPress = () => soon('A busca'),
}: {
  label: string;
  value: string;
  last?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}`}
      // O último campo (datas) tem o texto mais longo: ganha mais espaço.
      style={[styles.segment, !last && styles.segmentDivider, last && styles.segmentWide]}>
      <Text style={styles.segmentLabel}>{label}</Text>
      <Text style={styles.segmentValue} numberOfLines={1}>
        {value}
      </Text>
    </Pressable>
  );
}

/** Barra de navegação da web em telas largas (substitui a barra de abas). */
export function TopNav() {
  const pathname = usePathname();
  const { width } = useWindowDimensions();
  const roomy = width >= 1100;
  const { city, setCity } = useStore();
  const [picking, setPicking] = useState(false);

  return (
    <View style={styles.bar}>
      <CityPicker
        visible={picking}
        value={city}
        onClose={() => setPicking(false)}
        onChange={(c) => {
          setCity(c);
          router.navigate(HOME);
        }}
      />
      <View style={styles.inner}>
        <Link href={HOME} accessibilityLabel="TakeTo, página inicial">
          <Text style={styles.logo}>
            Take<Text style={styles.logoAccent}>To</Text>
          </Text>
        </Link>

        <View style={styles.search} accessibilityRole="search">
          {roomy && <SearchSegment label="O que" value="Qualquer equipamento" />}
          <SearchSegment label="Onde" value={getCity(city).name} onPress={() => setPicking(true)} />
          <SearchSegment label="Quando" value={formatDateRange(DEMO.dates.start, DEMO.dates.end)} last />
          <Pressable
            onPress={() => soon('A busca')}
            accessibilityRole="button"
            accessibilityLabel="Buscar"
            style={styles.searchBtn}>
            <Icon name="search" size={18} color="#fff" />
          </Pressable>
        </View>

        <View style={styles.right}>
          <Link href="/anunciar" style={[styles.listBtn, pathname === '/anunciar' && styles.listBtnOn]}>
            <Text style={styles.listBtnText}>Anunciar</Text>
          </Link>
          {LINKS.map((l) => {
            const on = pathname === l.path;
            const color = on ? colors.brand : colors.textMuted;
            return (
              <Link key={l.path} href={l.href} accessibilityLabel={l.label} style={styles.navLink}>
                <View style={styles.navItem}>
                  <Icon name={l.icon} size={20} color={color} />
                  {roomy && <Text style={[styles.navText, { color }, on && styles.navTextOn]}>{l.label}</Text>}
                </View>
              </Link>
            );
          })}
          <View style={styles.avatar} accessibilityLabel="Seu perfil">
            <Text style={styles.avatarText}>{DEMO.userInitial}</Text>
            <View style={styles.badge} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF0F3',
  },
  inner: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: PAGE_PADDING,
    height: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  logo: { fontSize: 26, fontWeight: '800', letterSpacing: -1, color: colors.ink },
  logoAccent: { color: colors.brand },
  search: {
    flex: 1,
    maxWidth: 640,
    marginHorizontal: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingLeft: 8,
    paddingRight: 6,
    paddingVertical: 6,
    ...shadow.soft,
  },
  segment: { flex: 1, paddingHorizontal: 14, paddingVertical: 2, minWidth: 0 },
  segmentWide: { flex: 1.5 },
  segmentDivider: { borderRightWidth: 1, borderRightColor: colors.border },
  segmentLabel: { fontSize: 11, fontWeight: '700', color: colors.text },
  segmentValue: { fontSize: 13, color: colors.textMuted, marginTop: 1 },
  searchBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  right: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  listBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  listBtnOn: { borderColor: colors.brand, backgroundColor: colors.brandSoft },
  listBtnText: { fontSize: 13, fontWeight: '600', color: colors.text },
  navLink: { paddingVertical: 4 },
  navItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  navText: { fontSize: 13 },
  navTextOn: { fontWeight: '700' },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: colors.danger,
    borderWidth: 2,
    borderColor: colors.surface,
  },
});
