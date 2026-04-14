
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "./header";
import { SidebarNav } from "@/components/navigation/sidebar-nav";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Shield, Clock, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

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
      title: "Logout Efetuado",
      description: message,
    });
    router.push("/login");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Sidebar Desktop */}
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col border-r bg-card md:flex">
        <div className="flex h-16 items-center border-b px-6 justify-between">
          <div className="flex items-center">
            <Shield className="h-6 w-6 text-primary mr-2" />
            <span className="text-xl font-bold tracking-tight text-primary">Patrimônio</span>
          </div>
        </div>
        <ScrollArea className="flex-1 py-4">
          <SidebarNav />
        </ScrollArea>
        <div className="mt-auto p-4 border-t space-y-3">
          {isTestMode && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 space-y-2">
              <div className="flex items-center gap-2 text-amber-700 font-bold text-[10px] uppercase">
                <Clock className="h-3 w-3" /> Sessão de Teste
              </div>
              <p className="text-[18px] font-mono font-bold text-amber-600 text-center">
                {formatTime(timeLeft)}
              </p>
              <p className="text-[9px] text-amber-500 text-center leading-tight">
                Os dados serão apagados ao sair.
              </p>
            </div>
          )}
          <div className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">
            Sincronizado com Manus DB
            <br />
            v2.4.0-stable
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col md:pl-64">
        <Header />
        {isTestMode && (
          <div className="bg-amber-500 text-white text-center py-1 text-[10px] font-bold flex items-center justify-center gap-2">
            <AlertTriangle className="h-3 w-3" /> VOCÊ ESTÁ NO MODO DE TESTE. NENHUM DADO SERÁ GRAVADO NO BANCO DE DADOS REAL.
          </div>
        )}
        <main className="flex-1 p-6 md:p-8">
          <div className="mx-auto max-w-7xl space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
