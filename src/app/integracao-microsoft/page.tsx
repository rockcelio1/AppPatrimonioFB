
'use client';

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
  CloudSync, 
  Settings2, 
  Activity, 
  History, 
  CheckCircle2, 
  AlertCircle,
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
    // Simulação de chamada segura ao backend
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
      { p: 70, m: "Comparando com base local (Nexus DB)..." },
      { p: 90, m: "Atualizando registros e inativando usuários..." },
      { p: 100, m: "Sincronização concluída com sucesso!" }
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
    }, 1000);
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <CloudSync className="h-8 w-8 text-primary" />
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
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-7 h-auto">
            <TabsTrigger value="status" className="py-3 flex flex-col gap-1">
              <Activity className="h-4 w-4" /> <span className="text-[10px] uppercase">Status</span>
            </TabsTrigger>
            <TabsTrigger value="config" className="py-3 flex flex-col gap-1">
              <Settings2 className="h-4 w-4" /> <span className="text-[10px] uppercase">Configuração</span>
            </TabsTrigger>
            <TabsTrigger value="sync" className="py-3 flex flex-col gap-1">
              <RefreshCw className="h-4 w-4" /> <span className="text-[10px] uppercase">Sincronização</span>
            </TabsTrigger>
            <TabsTrigger value="mapping" className="py-3 flex flex-col gap-1">
              <ArrowRightLeft className="h-4 w-4" /> <span className="text-[10px] uppercase">Mapeamento</span>
            </TabsTrigger>
            <TabsTrigger value="rules" className="py-3 flex flex-col gap-1">
              <ShieldCheck className="h-4 w-4" /> <span className="text-[10px] uppercase">Regras</span>
            </TabsTrigger>
            <TabsTrigger value="logs" className="py-3 flex flex-col gap-1">
              <History className="h-4 w-4" /> <span className="text-[10px] uppercase">Logs</span>
            </TabsTrigger>
            <TabsTrigger value="audit" className="py-3 flex flex-col gap-1">
              <Lock className="h-4 w-4" /> <span className="text-[10px] uppercase">Auditoria</span>
            </TabsTrigger>
          </TabsList>

          <div className="mt-6">
            {/* Aba Status */}
            <TabsContent value="status">
              <div className="grid gap-6 md:grid-cols-3">
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-lg">Saúde da Integração</CardTitle>
                    <CardDescription>Resumo da última execução e monitoramento de ativos.</CardDescription>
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
                    <div className="space-y-2 border-t pt-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Última Sincronização (Delta):</span>
                        <span className="font-medium">Hoje às 08:00</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Status do Token Delta:</span>
                        <Badge className="bg-emerald-500">Válido</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Webhook Microsoft:</span>
                        <span className="text-emerald-600 font-bold">Conectado</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Próximo Agendamento</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center justify-center py-6 text-center">
                    <Zap className="h-10 w-10 text-primary mb-2" />
                    <p className="text-sm font-medium">Sincronização Incremental</p>
                    <p className="text-2xl font-bold">Em 45 min</p>
                    <p className="text-xs text-muted-foreground mt-2">Intervalo de 1 hora configurado</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Aba Configuração */}
            <TabsContent value="config">
              <Card>
                <CardHeader>
                  <CardTitle>Credenciais e Ambiente</CardTitle>
                  <CardDescription>
                    As credenciais são armazenadas de forma segura no backend. O sistema utiliza autenticação Client Credentials (Server-to-Server).
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="tenantId">Tenant ID (Azure AD)</Label>
                      <Input id="tenantId" placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="clientId">Client ID (Aplicação)</Label>
                      <Input id="clientId" placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="secret">Client Secret</Label>
                      <div className="relative">
                        <Input id="secret" type="password" value="••••••••••••••••" readOnly />
                        <Lock className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="domain">Domínio do Tenant</Label>
                      <Input id="domain" placeholder="empresa.onmicrosoft.com" />
                    </div>
                  </div>
                  <div className="pt-4 border-t flex flex-col md:flex-row gap-4">
                    <div className="flex-1 space-y-2">
                      <Label>Endpoint Microsoft Graph</Label>
                      <Input defaultValue="https://graph.microsoft.com/v1.0" disabled />
                    </div>
                    <div className="flex items-end">
                      <Button variant="outline" className="gap-2 w-full md:w-auto" onClick={handleTestConnection} disabled={isTesting}>
                        {isTesting ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                        Testar Conexão
                      </Button>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t pt-6 bg-muted/10">
                  <Button className="gap-2">
                    <Settings2 className="h-4 w-4" /> Salvar Configurações
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Aba Sincronização */}
            <TabsContent value="sync">
              <Card>
                <CardHeader>
                  <CardTitle>Painel de Controle de Dados</CardTitle>
                  <CardDescription>Inicie processos manuais ou ative a automação.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {isSyncing && (
                    <div className="p-6 border rounded-xl bg-primary/5 space-y-4 animate-in fade-in slide-in-from-top-2">
                      <div className="flex justify-between items-end">
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-primary">{syncStatus}</p>
                          <p className="text-xs text-muted-foreground">Processando lote 2 de 5...</p>
                        </div>
                        <span className="text-2xl font-bold text-primary">{syncProgress}%</span>
                      </div>
                      <Progress value={syncProgress} className="h-3" />
                    </div>
                  )}

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Button 
                      variant="outline" 
                      className="h-24 flex-col gap-2 border-dashed border-2 hover:bg-muted/50 transition-all"
                      onClick={() => startSync('FULL')}
                      disabled={isSyncing}
                    >
                      <Database className="h-6 w-6 text-primary" />
                      <div className="text-center">
                        <p className="font-bold text-xs">Carga Completa (Full)</p>
                        <p className="text-[10px] text-muted-foreground">Bootstrap inicial da base</p>
                      </div>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-24 flex-col gap-2 border-dashed border-2 hover:bg-muted/50 transition-all"
                      onClick={() => startSync('DELTA')}
                      disabled={isSyncing}
                    >
                      <Zap className="h-6 w-6 text-amber-500" />
                      <div className="text-center">
                        <p className="font-bold text-xs">Incremental (Delta)</p>
                        <p className="text-[10px] text-muted-foreground">Sincronizar apenas mudanças</p>
                      </div>
                    </Button>
                    <div className="border rounded-xl p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <Label className="text-xs font-bold">Agenda Automática</Label>
                        <Switch defaultChecked />
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-2">Execução horária habilitada</p>
                    </div>
                    <div className="border rounded-xl p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <Label className="text-xs font-bold">Webhook Real-time</Label>
                        <Switch defaultChecked />
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-2">Change Notifications ativas</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Aba Logs */}
            <TabsContent value="logs">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Logs de Processamento</CardTitle>
                      <CardDescription>Histórico detalhado por usuário e item sincronizado.</CardDescription>
                    </div>
                    <div className="relative w-64">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Filtrar por nome ou e-mail..." className="pl-8 h-9" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader className="bg-muted/50">
                        <TableRow>
                          <TableHead className="text-xs">Data/Hora</TableHead>
                          <TableHead className="text-xs">Usuário M365</TableHead>
                          <TableHead className="text-xs">Ação</TableHead>
                          <TableHead className="text-xs">Resultado</TableHead>
                          <TableHead className="text-xs text-right">Detalhes</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {[
                          { date: "10/05 08:01", user: "ana.silva@empresa.com", action: "UPDATE", res: "Success" },
                          { date: "10/05 08:01", user: "carlos.melo@empresa.com", action: "CREATE", res: "Success" },
                          { date: "10/05 08:02", user: "pedro.lima@empresa.com", action: "DISABLE", res: "Success" },
                          { date: "10/05 08:05", user: "joao.teste@empresa.com", action: "IGNORE", res: "Filter Match" },
                        ].map((log, i) => (
                          <TableRow key={i}>
                            <TableCell className="text-[11px] font-mono">{log.date}</TableCell>
                            <TableCell className="text-xs font-medium">{log.user}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-[9px] uppercase">{log.action}</Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold">
                                <CheckCircle2 className="h-3 w-3" /> {log.res}
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="icon" className="h-7 w-7">
                                <ChevronRight className="h-4 w-4" />
                              </Button>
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

