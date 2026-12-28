import { EmptyState } from '@/components/empty-state';

export default function BookingsScreen() {
  return (
    <EmptyState
      emoji="📅"
      title="Nenhuma reserva"
      text="Suas reservas como locatário e como dono aparecem aqui."
    />
  );
}
