
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Laptop,
  PlusCircle,
  MousePointer2,
  Handshake,
  Hammer,
  FileText,
  Users,
  UserX,
  ScanQrCode,
  Upload,
  ShieldCheck,
  Settings,
  CloudSync
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Equipamentos", href: "/equipamentos", icon: Laptop },
  { label: "Cadastrar Equipamento", href: "/cadastro-equipamentos", icon: PlusCircle },
  { label: "Cadastro Periféricos", href: "/cadastro-perifericos", icon: MousePointer2 },
  { label: "Empréstimos", href: "/emprestimos", icon: Handshake },
  { label: "Manutenção", href: "/manutencao", icon: Hammer },
  { label: "Relatórios", href: "/relatorios", icon: FileText },
  { label: "Usuários", href: "/usuarios", icon: Users },
  { label: "M365 Integração", href: "/integracao-microsoft", icon: CloudSync },
  { label: "Demissão", href: "/demissao", icon: UserX },
  { label: "Conferência", href: "/conferencia", icon: ScanQrCode },
  { label: "Importar Dados", href: "/importar-dados", icon: Upload },
  { label: "Auditoria", href: "/auditoria", icon: ShieldCheck },
  { label: "Configurações", href: "/configuracoes", icon: Settings },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="grid items-start px-4 text-sm font-medium space-y-1">
      {menuItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted/50",
            pathname === item.href && "bg-primary/10 text-primary font-semibold"
          )}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
