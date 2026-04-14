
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
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useSidebar } from "@/components/ui/sidebar";

interface NavItem {
  label: string;
  href: string;
  icon: any;
  description: string;
}

export function SidebarNav() {
  const pathname = usePathname();
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  const mainItems: NavItem[] = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, description: "Visão geral do patrimônio e indicadores." },
    { label: "Equipamentos", href: "/equipamentos", icon: Laptop, description: "Lista completa de ativos e busca." },
    { label: "Cadastrar Equipamento", href: "/cadastro-equipamentos", icon: PlusCircle, description: "Adicionar novo hardware ao inventário." },
    { label: "Cadastro Periféricos", href: "/cadastro-perifericos", icon: MousePointer2, description: "Gerenciar mouses, teclados e acessórios." },
    { label: "Empréstimos", href: "/emprestimos", icon: Handshake, description: "Controlar saídas e devoluções de ativos." },
    { label: "Manutenção", href: "/manutencao", icon: Hammer, description: "Registrar reparos e ordens de serviço." },
    { label: "Relatórios", href: "/relatorios", icon: FileText, description: "Gerar planilhas e análises de dados." },
  ];

  const adminItems: NavItem[] = [
    { label: "Demissão", href: "/demissao", icon: UserX, description: "Checklist de devolução para desligamentos." },
    { label: "Conferência", href: "/conferencia", icon: ScanQrCode, description: "Scanner rápido de QR Code e etiquetas." },
    { label: "Importar Dados", href: "/importar-dados", icon: Upload, description: "Carga em lote via Excel ou JSON." },
    { label: "Auditoria", href: "/auditoria", icon: ShieldCheck, description: "Histórico imutável de ações no sistema." },
    { label: "Configurações", href: "/configuracoes", icon: Settings, description: "Parâmetros globais e segurança." },
  ];

  const NavLink = ({ item, isSub = false }: { item: NavItem, isSub?: boolean }) => {
    const isActive = pathname === item.href;
    
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <Link
            href={item.href}
            className={cn(
              "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all duration-300 overflow-hidden",
              "hover:text-primary hover:bg-primary/5",
              isActive && "bg-primary/10 text-primary font-semibold",
              isSub && "ml-4"
            )}
          >
            <item.icon className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110" />
            {!isCollapsed && <span className="truncate">{item.label}</span>}
            
            {/* Efeito de Brilho Azul (Shine Animation) */}
            <div className="absolute inset-0 -translate-x-full group-hover:animate-menu-shine pointer-events-none">
              <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-primary/10 to-transparent skew-x-[-25deg]" />
            </div>
          </Link>
        </TooltipTrigger>
        <TooltipContent side="right" className="bg-slate-900 text-white border-none text-xs">
          {item.description}
        </TooltipContent>
      </Tooltip>
    );
  };

  return (
    <nav className="grid items-start px-2 text-sm font-medium space-y-1">
      {mainItems.map((item) => (
        <NavLink key={item.href} item={item} />
      ))}

      {/* Menu Usuários Agrupado */}
      <div className="w-full">
        <Accordion type="single" collapsible className="border-none">
          <AccordionItem value="users" className="border-none">
            <Tooltip>
              <TooltipTrigger asChild>
                <AccordionTrigger className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-primary/5 hover:no-underline",
                  (pathname === "/usuarios" || pathname === "/integracao-microsoft") && "text-primary"
                )}>
                  <div className="flex items-center gap-3">
                    <Users className="h-4 w-4 shrink-0" />
                    {!isCollapsed && <span>Usuários</span>}
                  </div>
                </AccordionTrigger>
              </TooltipTrigger>
              <TooltipContent side="right" className="bg-slate-900 text-white border-none text-xs">
                Gestão de perfis e integração corporativa.
              </TooltipContent>
            </Tooltip>
            {!isCollapsed && (
              <AccordionContent className="pt-1 pb-1 ml-4 space-y-1 border-l-2 border-slate-100">
                <NavLink 
                  item={{ label: "Gestão de Usuários", href: "/usuarios", icon: Users, description: "Listagem e permissões de colaboradores." }} 
                  isSub 
                />
                <NavLink 
                  item={{ label: "M365 Integração", href: "/integracao-microsoft", icon: Cloud, description: "Sincronização com Microsoft Graph." }} 
                  isSub 
                />
              </AccordionContent>
            )}
          </AccordionItem>
        </Accordion>
      </div>

      {adminItems.map((item) => (
        <NavLink key={item.href} item={item} />
      ))}
    </nav>
  );
}
