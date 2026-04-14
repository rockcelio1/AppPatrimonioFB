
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
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-01T10:00:00Z',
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
    createdAt: '2024-02-15T14:30:00Z',
    updatedAt: '2024-02-15T14:30:00Z',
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
    createdAt: '2023-11-20T09:15:00Z',
    updatedAt: '2023-11-20T09:15:00Z',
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
    createdAt: '2024-03-10T11:00:00Z',
    updatedAt: '2024-03-10T11:00:00Z',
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
    createdAt: '2024-01-05T08:45:00Z',
    updatedAt: '2024-01-05T08:45:00Z',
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

export const MOCK_MAINTENANCE: Maintenance[] = [
  {
    id: 'm1',
    equipmentId: 'e3',
    problemDescription: 'Tela piscando e listras horizontais após 1 hora de uso.',
    companyName: 'TechAssist LTDA',
    entryDate: '2024-05-15',
    expectedExitDate: '2024-05-22',
    status: 'in_progress',
    laborCost: 150.00,
    partsCost: 320.00,
    totalCost: 470.00,
    createdAt: '2024-05-15T10:00:00Z',
  },
  {
    id: 'm2',
    equipmentId: 'e1',
    problemDescription: 'Substituição de bateria inchada.',
    companyName: 'Dell Oficial',
    entryDate: '2024-04-10',
    actualExitDate: '2024-04-15',
    status: 'completed',
    laborCost: 0.00,
    partsCost: 0.00,
    totalCost: 0.00,
    notes: 'Coberto pela garantia extendida.',
    createdAt: '2024-04-10T09:30:00Z',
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
    timestamp: '2024-05-20T10:00:00Z',
  }
];
