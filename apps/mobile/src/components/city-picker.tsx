import { CITIES, ITEMS, type CityId } from '@taketo/shared';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import { colors, radius } from '@/constants/theme';

type Props = {
  visible: boolean;
  value: CityId;
  onChange: (city: CityId) => void;
  onClose: () => void;
};

/** Janela para escolher a cidade da busca. */
export function CityPicker({ visible, value, onChange, onClose }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Fechar">
        {/* Pressable interno só para o toque no painel não fechar a janela. */}
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.title}>Onde você quer alugar?</Text>
          {CITIES.map((c) => {
            const on = c.id === value;
            const count = ITEMS.filter((i) => i.cityId === c.id).length;
            return (
              <Pressable
                key={c.id}
                onPress={() => {
                  onChange(c.id);
                  onClose();
                }}
                accessibilityRole="radio"
                accessibilityState={{ checked: on }}
                style={[styles.option, on && styles.optionOn]}>
                <View style={[styles.pin, on && styles.pinOn]}>
                  <Icon name="pin" size={18} color={on ? '#fff' : colors.text} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{c.name}</Text>
                  <Text style={styles.count}>{count} equipamentos disponíveis</Text>
                </View>
                {on && <Text style={styles.check}>✓</Text>}
              </Pressable>
            );
          })}
          <Text style={styles.soon}>Mais cidades em breve.</Text>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  sheet: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 20,
    gap: 10,
  },
  title: { fontSize: 19, fontWeight: '800', color: colors.text, marginBottom: 4 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  optionOn: { borderColor: colors.brand, backgroundColor: '#F7FDFB' },
  pin: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.track,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinOn: { backgroundColor: colors.brand },
  name: { fontSize: 15.5, fontWeight: '700', color: colors.text },
  count: { fontSize: 12.5, color: colors.textMuted, marginTop: 1 },
  check: { fontSize: 18, fontWeight: '800', color: colors.brand },
  soon: { fontSize: 12.5, color: colors.textSubtle, textAlign: 'center', marginTop: 4 },
});
