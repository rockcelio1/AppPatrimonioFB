
export type UserRole = 'user' | 'authorized' | 'technician' | 'admin' | 'full';

export interface User {
  id: string;
  name: string;
  email: string;
  registrationNumber: string; // matrícula
  department: string;
  position: string;
  status: 'active' | 'inactive';
  role: UserRole;
  phone?: string;
  observations?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Equipment {
  id: string;
  patrimonyNumber: string;
  qrCode?: string;
  barcode?: string;
  category: string;
  brand: string;
  model: string;
  serialNumber: string;
  serviceTag?: string;
  cpu?: string;
  ram?: string;
  storage?: string;
  storageType?: string;
  operatingSystem?: string;
  hostname?: string;
  macAddress?: string;
  purchaseDate?: string;
  purchaseValue?: number;
  warrantyStartDate?: string;
  warrantyEndDate?: string;
  supplier?: string;
  supplierContact?: string;
  invoiceUrl?: string;
  status: 'available' | 'assigned' | 'maintenance' | 'deprecated';
  location: string;
  notes?: string;
  currentUser?: string; // User ID
  createdAt: string;
  updatedAt: string;
}

export interface Peripheral {
  id: string;
  type: string;
  patrimonyNumber?: string;
  serialNumber: string;
  brand: string;
  model: string;
  status: 'available' | 'assigned' | 'defective';
  notes?: string;
  equipmentId?: string;
  userId?: string;
  createdAt: string;
}

export interface Loan {
  id: string;
  userId: string;
  equipmentId: string;
  peripheralIds: string[];
  loanDate: string;
  expectedReturnDate: string;
  actualReturnDate?: string;
  status: 'active' | 'returned' | 'late' | 'canceled';
  signatureUrl?: string;
  termsAccepted: boolean;
  createdAt: string;
}

export interface Maintenance {
  id: string;
  equipmentId: string;
  problemDescription: string;
  companyName: string;
  entryDate: string;
  expectedExitDate?: string;
  actualExitDate?: string;
  status: 'open' | 'in_progress' | 'completed';
  laborCost: number;
  partsCost: number;
  totalCost: number;
  notes?: string;
  invoiceUrl?: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorUserId: string;
  actorName: string;
  action: string;
  entityType: string;
  entityId: string;
  beforeData: any;
  afterData: any;
  metadata?: any;
  timestamp: string;
}
