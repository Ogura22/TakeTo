import type { Item } from '@taketo/shared';
import { categoryOf } from '@taketo/shared';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius } from '@/constants/theme';
import { HOME } from '@/lib/routes';

// Peças pequenas reutilizadas pelas telas.

/** Volta para a tela anterior; aberta por link direto (web), vai ao início. */
export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace(HOME);
}

export function BackButton({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable
      onPress={goBack}
      accessibilityRole="button"
      accessibilityLabel="Voltar"
      hitSlop={8}
      style={[styles.round, style]}>
      <SymbolView
        name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
        size={18}
        tintColor={colors.text}
      />
    </Pressable>
  );
}

/** Foto do item; enquanto não há fotos reais, um degradê com o emoji. */
export function ItemPhoto({
  item,
  size,
  style,
  children,
}: {
  item: Item;
  size: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
}) {
  return (
    <LinearGradient
      colors={item.placeholder}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.photo, style]}>
      <Text style={{ fontSize: size }}>{categoryOf(item).emoji}</Text>
      {children}
    </LinearGradient>
  );
}

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, onPress, variant = 'primary', disabled, loading, style }: ButtonProps) {
  const off = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={off}
      accessibilityRole="button"
      accessibilityState={{ disabled: off }}
      style={({ pressed }) => [
        styles.btn,
        variant === 'primary' && styles.btnPrimary,
        variant === 'secondary' && styles.btnSecondary,
        variant === 'danger' && styles.btnDanger,
        off && styles.btnOff,
        pressed && !off && styles.btnPressed,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#fff' : colors.text} />
      ) : (
        <Text
          style={[
            styles.btnText,
            variant === 'primary' && styles.btnTextPrimary,
            variant === 'danger' && styles.btnTextDanger,
          ]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

export function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  round: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  photo: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  btn: {
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  btnPrimary: { backgroundColor: colors.brand },
  btnSecondary: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  btnDanger: { backgroundColor: colors.surface, borderWidth: 1, borderColor: '#FECACA' },
  btnOff: { opacity: 0.45 },
  btnPressed: { opacity: 0.85 },
  btnText: { fontSize: 16, fontWeight: '700', color: colors.text },
  btnTextPrimary: { color: '#fff' },
  btnTextDanger: { color: '#DC2626' },
  divider: { height: 1, backgroundColor: '#EEF0F3', marginVertical: 20 },
});
