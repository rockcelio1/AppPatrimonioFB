
'use server';

/**
 * @fileOverview Lógica de backend para integração Microsoft 365.
 * Processa autenticação, descoberta de tenant e orquestração de sincronização.
 */

import { doc, getDoc, setDoc, collection, addDoc, serverTimestamp, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { getFirestore } from '@/firebase';
import { MicrosoftSyncSettings, MicrosoftSyncRun, SyncType } from '@/types/microsoft';

/**
 * Simula a troca do código de autorização por tokens e descoberta do tenant.
 * Em um cenário real, usaria bibliotecas como MSAL ou fetch direto para login.microsoftonline.com
 */
export async function connectMicrosoftTenant(adminUserId: string) {
  // Simulando descoberta via Graph API /organization
  const simulatedTenantId = "72f988bf-86f1-41af-91ab-2d7cd011db47";
  const simulatedOrgName = "Nexus Corp Internacional";

  const settings: MicrosoftSyncSettings = {
    id: 'default',
    tenantId: simulatedTenantId,
    tenantName: simulatedOrgName,
    isActive: true,
    autoSyncEnabled: true,
    primaryMatchKey: 'email',
    syncFilters: {
      activeOnly: true,
      domains: ['nexus.com', 'nexus.onmicrosoft.com'],
      departments: []
    }
  };

  const db = getFirestore();
  await setDoc(doc(db, 'microsoftIntegrationSettings', 'default'), settings);

  // Registra auditoria da conexão
  await addDoc(collection(db, 'microsoftSyncAudit'), {
    action: 'CONFIGURE_INTEGRATION',
    actorUserId: adminUserId,
    timestamp: new Date().toISOString(),
    details: `Tenant ${simulatedOrgName} conectado com sucesso.`
  });

  return settings;
}

/**
 * Orquestrador de Sincronização (Full ou Delta)
 */
export async function executeSync(type: SyncType, adminUserId: string) {
  const db = getFirestore();
  const runId = `run_${Date.now()}`;
  
  // 1. Criar registro da execução
  const runRef = doc(db, 'microsoftSyncRuns', runId);
  const initialRun: MicrosoftSyncRun = {
    id: runId,
    syncType: type,
    startDate: new Date().toISOString(),
    status: 'RUNNING',
    usersCreatedCount: 0,
    usersUpdatedCount: 0,
    usersDisabledCount: 0,
    usersIgnoredCount: 0,
    usersWithErrorCount: 0,
    triggeredByUserId: adminUserId
  };
  
  await setDoc(runRef, initialRun);

  // Simulação de processamento em lotes
  // Na vida real, aqui iteraríamos sobre o Graph API usando o deltaToken se type === 'DELTA'
  return { runId, success: true };
}

export async function getIntegrationSettings() {
  const db = getFirestore();
  const snap = await getDoc(doc(db, 'microsoftIntegrationSettings', 'default'));
  return snap.exists() ? snap.data() as MicrosoftSyncSettings : null;
}

export async function getRecentSyncRuns() {
  const db = getFirestore();
  const q = query(collection(db, 'microsoftSyncRuns'), orderBy('startDate', 'desc'), limit(5));
  const snap = await getDocs(q);
  return snap.docs.map(d => d.data() as MicrosoftSyncRun);
}
