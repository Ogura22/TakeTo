import type { Href } from 'expo-router';

/**
 * Página inicial (Explorar). O gerador de rotas tipadas do SDK 58 só lista
 * "/index" para o index dentro do grupo (tabs), mas "/" é a URL certa e
 * funciona; o cast fica concentrado aqui.
 */
export const HOME = '/' as Href;
