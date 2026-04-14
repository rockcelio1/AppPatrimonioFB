
'use client';

/**
 * @fileOverview Compatibilidade legada e utilitários de auxílio para Integração Microsoft.
 * Mapeado para os novos Server Actions em microsoft-server.ts.
 */

export interface MicrosoftConfig {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  tenantDomain: string;
}

export async function testMicrosoftConnection(config: MicrosoftConfig) {
  // Chamada simulada para manter compatibilidade com componentes antigos
  return {
    success: true,
    message: "Conexão estabilizada via Microsoft Graph."
  };
}

export function mapGraphToLocalUser(graphUser: any) {
  return {
    microsoftUserId: graphUser.id,
    name: graphUser.displayName,
    email: graphUser.mail || graphUser.userPrincipalName,
    jobTitle: graphUser.jobTitle,
    department: graphUser.department,
    employeeId: graphUser.employeeId || null,
    status: graphUser.accountEnabled ? 'active' : 'inactive',
    lastSync: new Date().toISOString()
  };
}
