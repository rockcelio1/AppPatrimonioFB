"use client";

import { useState, useEffect } from "react";
import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { 
  Cloud, 
  Settings2, 
  Activity, 
  History, 
  CheckCircle2, 
  Play,
  RefreshCw,
  Lock,
  Database,
  ArrowRightLeft,
  Search,
  ChevronRight,
  ShieldCheck,
  Zap,
  Loader2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { testMicrosoftConnection } from "@/services/microsoft-365";

export default function IntegracaoMicrosoftPage() {
  const { toast } = useToast();
  const [isTesting, setIsTesting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [syncStatus, setSyncStatus] = useState("Aguardando comando...");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleTestConnection = async () => {
    setIsTesting(true);
    const result = await testMicrosoftConnection({
      tenantId: "tenant-123",
      clientId: "client-abc",
      clientSecret: "••••••••",
      tenantDomain: "empresa.onmicrosoft.com"
    });
    
    setIsTesting(false);
    if (result.success) {
      toast({ title: "Sucesso", description: result.message });
    } else {
      toast({ variant: "destructive", title: "Erro", description: result.message });
    }
  };

  const startSync = (mode: 'FULL' | 'DELTA') => {
    setIsSyncing(true);
    setSyncProgress(0);
    setSyncStatus(`Iniciando sincronização ${mode}...`);

    const steps = [
      { p: 10, m: "Autenticando no Microsoft Entra ID..." },
      { p: 30, m: "Obtendo Token Delta..." },
      { p: 50, m: "Lendo usuários do Graph API (Página 1)..." },
      { p: 70, m: "Comparando com base local..." },
      { p: 90, m: "Atualizando registros..." },
      { p: 100, m: "Sincronização concluída!" }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setSyncProgress(steps[currentStep].p);
        setSyncStatus(steps[currentStep].m);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsSyncing(false);
        toast({ title: "Sincronização finalizada", description: "A base de usuários está atualizada." });
      }
    }, 800);
  };

  if (!mounted) return null;

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Cloud className="h-8 w-8 text-primary" />
              Integração Microsoft 365
            </h1>
            <p className="text-muted-foreground">Sincronização corporativa de usuários via Microsoft Graph (Entra ID).</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 gap-1.5 h-8">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Serviço Ativo
            </Badge>
          </div>
        </div>

        <Tabs defaultValue="status" className="w-full">
          <TabsList className="flex flex-wrap h-auto p-1 bg-muted">
            <TabsTrigger value="status" className="flex-1 gap-2 min-w-[120px]">
              <Activity className="h-4 w-4" /> Status
            </TabsTrigger>
            <TabsTrigger value="config" className="flex-1 gap-2 min-w-[120px]">
              <Settings2 className="h-4 w-4" /> Configuração
            </TabsTrigger>
            <TabsTrigger value="sync" className="flex-1 gap-2 min-w-[120px]">
              <RefreshCw className="h-4 w-4" /> Sync
            </TabsTrigger>
            <TabsTrigger value="mapping" className="flex-1 gap-2 min-w-[120px]">
              <ArrowRightLeft className="h-4 w-4" /> Campos
            </TabsTrigger>
            <TabsTrigger value="logs" className="flex-1 gap-2 min-w-[120px]">
              <History className="h-4 w-4" /> Logs
            </TabsTrigger>
          </TabsList>

          <div className="mt-6">
            <TabsContent value="status">
              <div className="grid gap-6 md:grid-cols-3">
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-lg">Saúde da Integração</CardTitle>
                    <CardDescription>Resumo da última execução e monitoramento.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-4 bg-muted/30 rounded-lg">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">Criados</p>
                        <h4 className="text-2xl font-bold">12</h4>
                      </div>
                      <div className="p-4 bg-muted/30 rounded-lg">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">Atualizados</p>
                        <h4 className="text-2xl font-bold">145</h4>
                      </div>
                      <div className="p-4 bg-muted/30 rounded-lg">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">Inativados</p>
                        <h4 className="text-2xl font-bold">3</h4>
                      </div>
                      <div className="p-4 bg-muted/30 rounded-lg">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">Erros</p>
                        <h4 className="text-2xl font-bold text-red-500">0</h4>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Agendamento</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center justify-center py-6 text-center">
                    <Zap className="h-10 w-10 text-primary mb-2" />
                    <p className="text-sm font-medium">Próxima Sync</p>
                    <p className="text-2xl font-bold">Em 45 min</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="config">
              <Card>
                <CardHeader>
                  <CardTitle>Credenciais</CardTitle>
                  <CardDescription>Segredos armazenados de forma segura no backend.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="tenantId">Tenant ID</Label>
                      <Input id="tenantId" placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="clientId">Client ID</Label>
                      <Input id="clientId" placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" />
                    </div>
                  </div>
                  <Button variant="outline" className="gap-2" onClick={handleTestConnection} disabled={isTesting}>
                    {isTesting ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                    Testar Conexão
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sync">
              <Card>
                <CardHeader>
                  <CardTitle>Controle de Dados</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {isSyncing && (
                    <div className="p-6 border rounded-xl bg-primary/5 space-y-4">
                      <div className="flex justify-between items-end">
                        <span className="text-sm font-bold text-primary">{syncStatus}</span>
                        <span className="text-2xl font-bold text-primary">{syncProgress}%</span>
                      </div>
                      <Progress value={syncProgress} className="h-3" />
                    </div>
                  )}
                  <div className="grid gap-4 md:grid-cols-2">
                    <Button variant="outline" className="h-24 flex-col gap-2 border-dashed border-2" onClick={() => startSync('FULL')} disabled={isSyncing}>
                      <Database className="h-6 w-6 text-primary" />
                      <p className="font-bold text-xs">Carga Completa</p>
                    </Button>
                    <Button variant="outline" className="h-24 flex-col gap-2 border-dashed border-2" onClick={() => startSync('DELTA')} disabled={isSyncing}>
                      <Zap className="h-6 w-6 text-amber-500" />
                      <p className="font-bold text-xs">Incremental (Delta)</p>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="logs">
              <Card>
                <CardHeader>
                  <CardTitle>Logs Recentes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader className="bg-muted/50">
                        <TableRow>
                          <TableHead>Data</TableHead>
                          <TableHead>Usuário</TableHead>
                          <TableHead>Ação</TableHead>
                          <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {[
                          { date: "10/05 08:01", user: "ana.silva@empresa.com", action: "UPDATE" },
                          { date: "10/05 08:01", user: "carlos.melo@empresa.com", action: "CREATE" },
                        ].map((log, i) => (
                          <TableRow key={i}>
                            <TableCell className="text-xs font-mono">{log.date}</TableCell>
                            <TableCell className="text-xs">{log.user}</TableCell>
                            <TableCell><Badge variant="outline">{log.action}</Badge></TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="icon"><ChevronRight className="h-4 w-4" /></Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </AuthenticatedLayout>
  );
}