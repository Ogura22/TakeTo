import { TabList, TabSlot, TabTrigger, Tabs, type TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import { colors } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';
import { HOME } from '@/lib/routes';
import type { Href } from 'expo-router';

// Na web não existe barra de abas do sistema: este layout substitui o
// _layout.tsx (abas nativas). Em janela estreita imita a barra inferior do
// app; em janela larga (PC) a navegação é a TopNav do _layout.web.tsx raiz.

const TABS: { name: string; href: Href; label: string; icon: IconName }[] = [
  { name: 'index', href: HOME, label: 'Explorar', icon: 'explore' },
  { name: 'salvos', href: '/salvos', label: 'Salvos', icon: 'heart' },
  { name: 'anunciar', href: '/anunciar', label: 'Anunciar', icon: 'add' },
  { name: 'reservas', href: '/reservas', label: 'Reservas', icon: 'calendar' },
  { name: 'mensagens', href: '/mensagens', label: 'Mensagens', icon: 'chat' },
];

type TabButtonProps = TabTriggerSlotProps & { icon: IconName; label: string };

// O `ref` do TabTriggerSlotProps tem um tipo que não bate com o Pressable no
// SDK 58; o botão não precisa dele, então fica de fora.
function TabButton({ icon, label, isFocused, ref: _ref, ...props }: TabButtonProps) {
  const color = isFocused ? colors.brand : colors.textSubtle;
  return (
    <Pressable {...props} style={styles.tab}>
      <Icon name={icon} size={22} color={color} />
      <Text style={[styles.tabLabel, { color }, isFocused && styles.tabLabelOn]}>{label}</Text>
    </Pressable>
  );
}

export default function WebTabsLayout() {
  const { topNav } = useResponsive();

  return (
    <Tabs style={styles.tabs}>
      <TabSlot style={styles.slot} />
      {/* Em tela larga a navegação é a TopNav; a TabList continua
          montada (escondida) porque é ela que declara as rotas. */}
      <TabList style={topNav ? styles.hidden : styles.tabBar}>
        {TABS.map((t) => (
          <TabTrigger key={t.name} name={t.name} href={t.href} asChild>
            <TabButton icon={t.icon} label={t.label} />
          </TabTrigger>
        ))}
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabs: { flex: 1 },
  hidden: { display: 'none' },
  // Sem isto a página inteira rola e a barra de abas some abaixo da dobra.
  slot: { flex: 1, minHeight: 0 },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderTopWidth: 1,
    borderTopColor: '#EEF0F3',
    paddingTop: 8,
    paddingBottom: 12,
  },
  tab: { flex: 1, alignItems: 'center', gap: 2 },
  tabLabel: { fontSize: 11 },
  tabLabelOn: { fontWeight: '700' },
});
