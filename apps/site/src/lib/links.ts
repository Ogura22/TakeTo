// Endereço do app web (Expo). Na Vercel, defina NEXT_PUBLIC_APP_URL no projeto do site.
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:8081").replace(/\/$/, "");

export const appLinks = {
  explorar: APP_URL,
  anunciar: `${APP_URL}/anunciar`,
  reservas: `${APP_URL}/reservas`,
};
