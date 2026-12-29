import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { colors } from '@/constants/theme';
import { StoreProvider } from '@/data/store';

const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.background, primary: colors.brand },
};

// Pilha de navegação: as abas ficam embaixo e as telas de item, reserva etc.
// abrem por cima delas (com o gesto de voltar do sistema).
export default function RootLayout() {
  return (
    <ThemeProvider value={theme}>
      <StoreProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} />
      </StoreProvider>
    </ThemeProvider>
  );
}
