import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getItem,
  nextStatus,
  quote,
  type Booking,
  type BookingStatus,
  type CityId,
  type DateRange,
  type PickupMethod,
} from '@taketo/shared';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

// Camada de dados local (opção A): guarda salvos e reservas no aparelho ou no
// navegador. As telas só usam useStore(); quando o Supabase entrar, trocamos
// a implementação daqui sem mexer nelas.

// v2: itens passaram de Florianópolis para RJ/SP; dados da v1 são descartados.
const STORAGE_KEY = 'taketo:v2';

type Persisted = { saved: string[]; bookings: Booking[]; city: CityId };

const INITIAL: Persisted = { saved: ['i2'], bookings: [], city: 'rj' };

export type NewBooking = { itemId: string; range: DateRange; pickup: PickupMethod; message?: string };

type Store = {
  ready: boolean;
  /** Cidade escolhida na busca (Explorar e mapa mostram só ela). */
  city: CityId;
  setCity: (city: CityId) => void;
  saved: ReadonlySet<string>;
  bookings: Booking[];
  toggleSaved: (itemId: string) => void;
  createBooking: (input: NewBooking) => Booking;
  cancelBooking: (bookingId: string) => void;
  /** Só para testes: simula a próxima etapa (dono aceitou, pagou etc.). */
  advanceBooking: (bookingId: string) => void;
  resetAll: () => void;
};

const StoreContext = createContext<Store | null>(null);

function newId() {
  return `b${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Persisted>(INITIAL);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setData({ ...INITIAL, ...(JSON.parse(raw) as Partial<Persisted>) });
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch(() => {});
  }, [data, ready]);

  const setStatus = useCallback((bookingId: string, status: (b: Booking) => BookingStatus) => {
    setData((d) => ({
      ...d,
      bookings: d.bookings.map((b) => (b.id === bookingId ? { ...b, status: status(b) } : b)),
    }));
  }, []);

  const store = useMemo<Store>(
    () => ({
      ready,
      city: data.city,
      setCity: (city) => setData((d) => ({ ...d, city })),
      saved: new Set(data.saved),
      bookings: data.bookings,
      toggleSaved: (itemId) =>
        setData((d) => ({
          ...d,
          saved: d.saved.includes(itemId) ? d.saved.filter((id) => id !== itemId) : [...d.saved, itemId],
        })),
      createBooking: ({ itemId, range, pickup, message }) => {
        const item = getItem(itemId);
        if (!item) throw new Error(`Item ${itemId} não existe`);
        const booking: Booking = {
          id: newId(),
          itemId,
          range,
          pickup,
          message,
          // Reserva imediata dispensa o aceite do dono.
          status: item.instantBook ? 'aceita' : 'solicitada',
          quote: quote(item, range, pickup),
          createdAt: new Date().toISOString(),
        };
        setData((d) => ({ ...d, bookings: [booking, ...d.bookings] }));
        return booking;
      },
      cancelBooking: (bookingId) => setStatus(bookingId, () => 'cancelada'),
      advanceBooking: (bookingId) => setStatus(bookingId, (b) => nextStatus(b.status) ?? b.status),
      resetAll: () => setData((d) => ({ ...INITIAL, city: d.city })),
    }),
    [data, ready, setStatus],
  );

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore precisa estar dentro de <StoreProvider>');
  return store;
}
