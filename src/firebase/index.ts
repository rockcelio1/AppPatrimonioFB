
import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth as getFirebaseAuth, Auth } from 'firebase/auth';
import { getFirestore as getFirebaseFirestore, Firestore } from 'firebase/firestore';

// Função de inicialização robusta para ambos os ambientes (Browser e Node.js)
export function initializeFirebase() {
  if (!getApps().length) {
    let firebaseApp;
    try {
      // Tenta inicialização automática do App Hosting
      firebaseApp = initializeApp();
    } catch (e) {
      // Fallback para o objeto de configuração manual
      firebaseApp = initializeApp(firebaseConfig);
    }
    return getSdks(firebaseApp);
  }
  return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp) {
  return {
    firebaseApp,
    auth: getFirebaseAuth(firebaseApp),
    firestore: getFirebaseFirestore(firebaseApp)
  };
}

/** Utility para obter o Firestore em qualquer ambiente (Server Actions ou Components) */
export const getFirestore = (): Firestore => initializeFirebase().firestore;

/** Utility para obter o Auth em qualquer ambiente */
export const getAuth = (): Auth => initializeFirebase().auth;

export * from './provider';
export * from './client-provider';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
