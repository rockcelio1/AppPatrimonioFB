
export type SyncStatus = 'IDLE' | 'RUNNING' | 'SUCCESS' | 'FAILED' | 'PARTIAL_SUCCESS';
export type SyncType = 'FULL' | 'DELTA' | 'WEBHOOK';

export interface MicrosoftOrganization {
  id: string;
  displayName: string;
  verifiedDomains: string[];
}

export interface MicrosoftSyncRun {
  id: string;
  syncType: SyncType;
  startDate: string;
  endDate?: string;
  status: SyncStatus;
  usersCreatedCount: number;
  usersUpdatedCount: number;
  usersDisabledCount: number;
  usersIgnoredCount: number;
  usersWithErrorCount: number;
  errorMessage?: string;
  triggeredByUserId: string;
}

export interface MicrosoftSyncSettings {
  id: string;
  tenantId: string;
  tenantName: string;
  isActive: boolean;
  autoSyncEnabled: boolean;
  lastSyncDate?: string;
  primaryMatchKey: 'email' | 'employeeId' | 'userPrincipalName';
  syncFilters: {
    activeOnly: boolean;
    domains: string[];
    departments: string[];
  };
}
