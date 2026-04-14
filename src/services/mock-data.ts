
import { User, Equipment, Loan, Maintenance, AuditLog } from "@/types";

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Admin Nexus',
    email: 'admin@nexus.com',
    registrationNumber: 'NX001',
    department: 'TI',
    position: 'Diretor de TI',
    status: 'active',
    role: 'full',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'u2',
    name: 'João Silva',
    email: 'joao@empresa.com',
    registrationNumber: 'M1234',
    department: 'Comercial',
    position: 'Vendedor',
    status: 'active',
    role: 'user',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export const MOCK_EQUIPMENT: Equipment[] = [
  {
    id: 'e1',
    patrimonyNumber: 'PAT0001',
    category: 'Laptop',
    brand: 'Dell',
    model: 'Latitude 5420',
    serialNumber: 'SN987654321',
    serviceTag: 'ST12345',
    status: 'assigned',
    location: 'Sede - Bloco A',
    currentUser: 'u2',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    warrantyEndDate: '2025-12-31',
  },
  {
    id: 'e2',
    patrimonyNumber: 'PAT0002',
    category: 'Laptop',
    brand: 'Apple',
    model: 'MacBook Pro M2',
    serialNumber: 'SN_APPLE_99',
    status: 'available',
    location: 'Estoque Central',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    warrantyEndDate: '2026-06-15',
  },
  {
    id: 'e3',
    patrimonyNumber: 'PAT0003',
    category: 'Monitor',
    brand: 'LG',
    model: 'Ultrawide 29',
    serialNumber: 'SN_LG_33',
    status: 'maintenance',
    location: 'Oficina Externa',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    warrantyEndDate: '2024-05-20',
  }
];

export const MOCK_LOANS: Loan[] = [
  {
    id: 'l1',
    userId: 'u2',
    equipmentId: 'e1',
    peripheralIds: [],
    loanDate: '2023-10-01',
    expectedReturnDate: '2024-10-01',
    status: 'active',
    termsAccepted: true,
    createdAt: '2023-10-01T09:00:00Z',
  }
];

export const MOCK_AUDIT: AuditLog[] = [
  {
    id: 'a1',
    actorUserId: 'u1',
    actorName: 'Admin Nexus',
    action: 'CREATE_EQUIPMENT',
    entityType: 'EQUIPMENT',
    entityId: 'e2',
    beforeData: null,
    afterData: { patrimonyNumber: 'PAT0002' },
    timestamp: new Date().toISOString(),
  }
];
