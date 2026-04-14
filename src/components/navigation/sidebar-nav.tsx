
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
  Cloud
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function SidebarNav() {
  const pathname = usePathname();

  const mainItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Equipamentos", href: "/equipamentos", icon: Laptop },
    { label: "Cadastrar Equipamento", href: "/cadastro-equipamentos", icon: PlusCircle },
    { label: "Cadastro Periféricos", href: "/cadastro-perifericos", icon: MousePointer2 },
    { label: "Empréstimos", href: "/emprestimos", icon: Handshake },
    { label: "Manutenção", href: "/manutencao", icon: Hammer },
    { label: "Relatórios", href: "/relatorios", icon: FileText },
  ];

  const adminItems = [
    { label: "Demissão", href: "/demissao", icon: UserX },
    { label: "Conferência", href: "/conferencia", icon: ScanQrCode },
    { label: "Importar Dados", href: "/importar-dados", icon: Upload },
    { label: "Auditoria", href: "/auditoria", icon: ShieldCheck },
    { label: "Configurações", href: "/configuracoes", icon: Settings },
  ];

  return (
    <nav className="grid items-start px-4 text-sm font-medium space-y-1">
      {mainItems.map((item) => (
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

      {/* Menu Usuários Agrupado */}
      <Accordion type="single" collapsible className="w-full border-none">
        <AccordionItem value="users" className="border-none">
          <AccordionTrigger className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted/50 hover:no-underline",
            (pathname === "/usuarios" || pathname === "/integracao-microsoft") && "text-primary"
          )}>
            <div className="flex items-center gap-3">
              <Users className="h-4 w-4" />
              <span>Usuários</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-1 pb-1 ml-4 space-y-1 border-l-2 border-slate-100 ml-6">
            <Link
              href="/usuarios"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted/50",
                pathname === "/usuarios" && "bg-primary/10 text-primary font-semibold"
              )}
            >
              Gestão de Usuários
            </Link>
            <Link
              href="/integracao-microsoft"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted/50",
                pathname === "/integracao-microsoft" && "bg-primary/10 text-primary font-semibold"
              )}
            >
              <div className="flex items-center gap-2">
                <Cloud className="h-3 w-3" />
                M365 Integração
              </div>
            </Link>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {adminItems.map((item) => (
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
