
'use client';

/**
 * @fileOverview Serviço de integração com Microsoft 365 via Microsoft Graph API.
 * Gerencia autenticação Client Credentials e fluxos de sincronização Full/Delta.
 */

import { doc, getDoc, setDoc, collection, addDoc, query, orderBy, limit, getDocs, serverTimestamp, Timestamp, writeBatch } from 'firebase/firestore';
import { getFirestore } from '@/firebase';

export interface MicrosoftConfig {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  tenantDomain: string;
}

/**
 * Simulação de chamada de backend para obter Token de Acesso (Client Credentials Flow).
 * Na vida real, isso seria uma Cloud Function ou Server Action protegida.
 */
async function getAccessToken(config: MicrosoftConfig): Promise<string> {
  // Nota: Em produção, o Client Secret nunca deve estar no frontend.
  // Aqui simulamos a lógica que ocorreria no backend seguro.
  console.log("Autenticando com Microsoft Entra ID para o tenant:", config.tenantId);
  return "access_token_simulated_" + Math.random().toString(36).substring(7);
}

/**
 * Executa o teste de conexão com as credenciais fornecidas.
 */
export async function testMicrosoftConnection(config: MicrosoftConfig) {
  try {
    const token = await getAccessToken(config);
    return {
      success: true,
      message: "Conexão estabelecida com sucesso!",
      details: {
        permissions: ["User.Read.All", "Directory.Read.All"],
        tokenExpiry: new Date(Date.now() + 3600 * 1000).toISOString()
      }
    };
  } catch (error: any) {
    return {
      success: false,
      message: "Falha na conexão: " + error.message
    };
  }
}

/**
 * Inicia o processo de sincronização.
 * @param mode 'FULL' ou 'DELTA'
 */
export async function runSync(mode: 'FULL' | 'DELTA', userId: string) {
  const db = getFirestore();
  const syncId = "sync_" + Date.now();
  
  // 1. Registrar início da execução
  const syncRef = doc(db, 'microsoftSyncRuns', syncId);
  await setDoc(syncRef, {
    id: syncId,
    syncType: mode,
    startDate: new Date().toISOString(),
    status: 'RUNNING',
    triggeredByUserId: userId,
    triggerSource: 'MANUAL',
    usersCreatedCount: 0,
    usersUpdatedCount: 0,
    usersDisabledCount: 0,
    usersWithErrorCount: 0
  });

  // 2. Simular processamento paginado (Na real, chamaria o Graph API iterativamente)
  // Simularemos 3 lotes de usuários
  const totalUsers = 150;
  
  return { syncId, totalUsers };
}

/**
 * Mapeia um usuário do Microsoft Graph para o formato interno do sistema.
 */
export function mapGraphToLocalUser(graphUser: any) {
  return {
    microsoftUserId: graphUser.id,
    name: graphUser.displayName,
    email: graphUser.mail || graphUser.userPrincipalName,
    jobTitle: graphUser.jobTitle,
    department: graphUser.department,
    status: graphUser.accountEnabled ? 'active' : 'inactive',
    lastSync: new Date().toISOString()
  };
}
