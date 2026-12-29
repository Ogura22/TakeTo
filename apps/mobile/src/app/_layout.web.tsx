import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { TopNav } from '@/components/web/top-nav';
import { colors } from '@/constants/theme';
import { StoreProvider } from '@/data/store';
import { useResponsive } from '@/hooks/use-responsive';

const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.background, primary: colors.brand },
};

// Na web, em janela larga, a TopNav fica acima de todas as telas (abas,
// item, reserva), como num site.
export default function RootWebLayout() {
  const { topNav } = useResponsive();
  return (
    <ThemeProvider value={theme}>
      <StoreProvider>
        <View style={styles.page}>
          {topNav && <TopNav />}
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} />
        </View>
      </StoreProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
});
