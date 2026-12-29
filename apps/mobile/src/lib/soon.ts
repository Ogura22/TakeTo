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

/** Pede confirmação antes de uma ação difícil de desfazer (ex.: cancelar). */
export function confirmAction(title: string, message: string, confirmLabel: string, onConfirm: () => void) {
  if (Platform.OS === 'web') {
    const ask = (globalThis as { confirm?: (m: string) => boolean }).confirm;
    if (ask?.(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Voltar', style: 'cancel' },
    { text: confirmLabel, style: 'destructive', onPress: onConfirm },
  ]);
}
