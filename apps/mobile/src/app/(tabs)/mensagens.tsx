import { EmptyState } from '@/components/empty-state';

export default function MessagesScreen() {
  return (
    <EmptyState
      emoji="💬"
      title="Sem conversas"
      text="Combine retirada e devolução com o dono por aqui."
    />
  );
}
