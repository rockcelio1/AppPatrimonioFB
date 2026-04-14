
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "./header";
import { SidebarNav } from "@/components/navigation/sidebar-nav";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Shield, Clock, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [isTestMode, setIsTestMode] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutos em segundos

  useEffect(() => {
    const testMode = sessionStorage.getItem("isTestMode") === "true";
    setIsTestMode(testMode);

    if (testMode) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            handleLogout("Sessão de teste expirada (10 min).");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [router]);

  const handleLogout = (message: string) => {
    sessionStorage.clear();
    toast({
      variant: "destructive",
      title: "Sessão Encerrada",
      description: message,
    });
    router.push("/login");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isUrgent = timeLeft <= 60;

  return (
    <TooltipProvider delayDuration={300}>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background">
          <Sidebar collapsible="icon" className="border-r bg-card shadow-sm">
            <SidebarHeader className="flex h-16 items-center px-4 border-b">
              <div className="flex items-center overflow-hidden">
                <Shield className="h-6 w-6 text-primary shrink-0 mr-2" />
                <span className="text-xl font-bold tracking-tight text-primary whitespace-nowrap group-data-[collapsible=icon]:hidden">
                  Patrimônio
                </span>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <ScrollArea className="flex-1 py-4">
                <SidebarNav />
              </ScrollArea>
            </SidebarContent>
            <SidebarFooter className="p-4 border-t space-y-3">
              {isTestMode && (
                <div className={cn(
                  "border rounded-lg p-2 space-y-1 transition-all duration-300 group-data-[collapsible=icon]:p-1 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:justify-center",
                  isUrgent 
                    ? "bg-red-50 border-red-300 animate-pulse" 
                    : "bg-amber-50 border-amber-200"
                )}>
                  <div className={cn(
                    "flex items-center gap-2 font-bold text-[10px] uppercase group-data-[collapsible=icon]:hidden",
                    isUrgent ? "text-red-700" : "text-amber-700"
                  )}>
                    <Clock className="h-3 w-3" /> {isUrgent ? "Expira em breve!" : "Sessão de Teste"}
                  </div>
                  <p className={cn(
                    "text-[14px] font-mono font-bold text-center group-data-[collapsible=icon]:text-[9px]",
                    isUrgent ? "text-red-600" : "text-amber-600"
                  )}>
                    {formatTime(timeLeft)}
                  </p>
                </div>
              )}
              <div className="rounded-lg bg-muted p-3 text-[10px] text-muted-foreground group-data-[collapsible=icon]:hidden">
                Sincronizado com Manus DB
                <br />
                v2.4.0-stable
              </div>
            </SidebarFooter>
          </Sidebar>

          <div className="flex flex-1 flex-col">
            <Header />
            {isTestMode && (
              <div className={cn(
                "text-white text-center py-1 text-[10px] font-bold flex items-center justify-center gap-2 transition-colors",
                isUrgent ? "bg-red-600 animate-pulse" : "bg-amber-500"
              )}>
                <AlertTriangle className="h-3 w-3" /> 
                {isUrgent 
                  ? "ATENÇÃO: A SESSÃO DE TESTE EXPIRARÁ EM ALGUNS SEGUNDOS!" 
                  : "MODO TESTE ATIVO: DADOS NÃO SERÃO GRAVADOS."
                }
              </div>
            )}
            <main className="flex-1 p-4 md:p-8">
              <div className="mx-auto max-w-7xl">
                {children}
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
}
