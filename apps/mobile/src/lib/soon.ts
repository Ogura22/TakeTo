import { Alert, Platform } from 'react-native';

/** Avisa que uma função ainda não existe. Na web o Alert do RN não faz nada. */
export function soon(what: string) {
  const message = `${what} ainda está em construção.`;
  if (Platform.OS === 'web') {
    (globalThis as { alert?: (m: string) => void }).alert?.(`Em breve\n\n${message}`);
  } else {
    Alert.alert('Em breve', message);
  }
}
