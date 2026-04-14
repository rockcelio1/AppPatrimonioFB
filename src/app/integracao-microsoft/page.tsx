
"use client";

import { useState, useEffect } from "react";
import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  Cloud, 
  Settings2, 
  Activity, 
  History, 
  CheckCircle2, 
  RefreshCw,
  Database,
  ArrowRightLeft,
  ShieldCheck,
  Zap,
  Loader2,
  AlertTriangle,
  ExternalLink,
  Users,
  Info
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
import { connectMicrosoftTenant, executeSync, getIntegrationSettings, getRecentSyncRuns } from "@/services/microsoft-server";
import { MicrosoftSyncSettings, MicrosoftSyncRun } from "@/types/microsoft";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function IntegracaoMicrosoftPage() {
  const { toast } = useToast();
  const [settings, setSettings] = useState<MicrosoftSyncSettings | null>(null);
  const [history, setHistory] = useState<MicrosoftSyncRun[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [syncStep, setSyncStep] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    loadData();
  }, []);

  async function loadData() {
    const [s, h] = await Promise.all([getIntegrationSettings(), getRecentSyncRuns()]);
    setSettings(s);
    setHistory(h);
  }

  const handleConnect = async () => {
    setIsConnecting(true);
    setSyncStep("Abrindo login Microsoft...");
    
    // Simulação do fluxo PKCE
    setTimeout(async () => {
      setSyncStep("Autenticando administrador...");
      setTimeout(async () => {
        setSyncStep("Identificando Tenant e Organização...");
        const result = await connectMicrosoftTenant("admin-current");
        setSettings(result);
        setIsConnecting(false);
        setSyncStep("");
        toast({ title: "Microsoft 365 Conectado", description: `Organização ${result.tenantName} identificada.` });
        loadData();
      }, 1500);
    }, 1000);
  };

  const handleSync = async (type: 'FULL' | 'DELTA') => {
    setIsSyncing(true);
    setSyncProgress(0);
    
    const steps = [
      { p: 10, m: "Validando tokens de acesso..." },
      { p: 30, m: type === 'DELTA' ? "Obtendo delta token..." : "Iniciando varredura completa..." },
      { p: 60, m: "Mapeando usuários do Microsoft Graph..." },
      { p: 85, m: "Atualizando base local de usuários..." },
      { p: 100, m: "Finalizado!" }
    ];

    for (const step of steps) {
      setSyncStep(step.m);
      setSyncProgress(step.p);
      await new Promise(r => setTimeout(r, 800));
    }

    await executeSync(type, "admin-current");
    setIsSyncing(false);
    toast({ title: "Sincronização concluída", description: "Os usuários foram atualizados com sucesso." });
    loadData();
  };

  if (!mounted) return null;

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Cloud className="h-8 w-8 text-primary" />
              Integração Microsoft 365
            </h1>
            <p className="text-muted-foreground">Gestão automatizada de usuários via Microsoft Graph.</p>
          </div>
          {settings?.isActive && (
            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 gap-1.5 h-9 px-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Conectado: {settings.tenantName}
            </Badge>
          )}
        </div>

        {!settings?.isActive ? (
          <Card className="border-dashed border-2 bg-muted/20">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                <Cloud className="h-10 w-10 text-primary" />
              </div>
              <div className="max-w-md space-y-2">
                <h2 className="text-2xl font-bold">Conectar Microsoft 365</h2>
                <p className="text-muted-foreground italic">
                  Clique no botão abaixo para autorizar o acesso ao seu diretório corporativo. Identificaremos sua organização automaticamente.
                </p>
              </div>
              <Button size="lg" className="px-12 gap-2 h-14 text-lg shadow-xl transition-all hover:scale-105" onClick={handleConnect} disabled={isConnecting}>
                {isConnecting ? <Loader2 className="h-5 w-5 animate-spin" /> : <ShieldCheck className="h-5 w-5" />}
                {isConnecting ? syncStep : "Conectar Microsoft 365"}
              </Button>
              <p className="text-[10px] text-muted-foreground max-w-xs">
                Ao conectar, você concorda em permitir que o Nexus leia perfis de usuários e dados da organização conforme as permissões do Microsoft Entra ID.
              </p>
            </CardContent>
          </Card>
        ) : (
          <Tabs defaultValue="status" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto p-1">
              <TabsTrigger value="status" className="gap-2"><Activity className="h-4 w-4" /> Painel</TabsTrigger>
              <TabsTrigger value="sync" className="gap-2"><RefreshCw className="h-4 w-4" /> Sincronizar</TabsTrigger>
              <TabsTrigger value="rules" className="gap-2"><ShieldCheck className="h-4 w-4" /> Regras</TabsTrigger>
              <TabsTrigger value="mapping" className="gap-2"><ArrowRightLeft className="h-4 w-4" /> Mapeamento</TabsTrigger>
              <TabsTrigger value="logs" className="gap-2"><History className="h-4 w-4" /> Histórico</TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="status" className="space-y-6">
                <div className="grid gap-6 md:grid-cols-3">
                  <Card className="md:col-span-2">
                    <CardHeader>
                      <CardTitle className="text-lg">Informações da Organização</CardTitle>
                      <CardDescription>Dados detectados automaticamente durante a conexão.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <Label className="text-[10px] text-muted-foreground uppercase font-bold">Nome da Organização</Label>
                          <p className="font-semibold text-slate-900">{settings.tenantName}</p>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-[10px] text-muted-foreground uppercase font-bold">Tenant ID</Label>
                          <p className="font-mono text-xs truncate" title={settings.tenantId}>{settings.tenantId}</p>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-[10px] text-muted-foreground uppercase font-bold">Domínios Verificados</Label>
                          <div className="flex flex-wrap gap-1">
                            {settings.syncFilters.domains.map(d => (
                              <Badge key={d} variant="secondary" className="text-[9px]">{d}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-[10px] text-muted-foreground uppercase font-bold">Status da Integração</Label>
                          <p className="text-emerald-600 font-bold flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Operacional</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary text-white">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Zap className="h-5 w-5" /> Sincronização
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center py-4 text-center">
                      <p className="text-xs opacity-80 uppercase font-bold">Próxima Execução</p>
                      <p className="text-3xl font-bold my-2">Em 12 min</p>
                      <Badge className="bg-white/20 text-white hover:bg-white/30 border-none">Modo: Incremental (Delta)</Badge>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid gap-6 md:grid-cols-4">
                  {[
                    { label: "Total Usuários", value: "1.240", icon: Users, color: "text-blue-600" },
                    { label: "Sincronizados", value: "1.198", icon: CheckCircle2, color: "text-emerald-600" },
                    { label: "Erros/Conflitos", value: "2", icon: AlertTriangle, color: "text-amber-600" },
                    { label: "Última Sync", value: "Hoje, 08:00", icon: History, color: "text-slate-600" },
                  ].map((stat, i) => (
                    <Card key={i}>
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className={`p-2 rounded-lg bg-muted/50 ${stat.color}`}>
                          <stat.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-muted-foreground uppercase">{stat.label}</p>
                          <p className="text-xl font-bold">{stat.value}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="sync">
                <Card>
                  <CardHeader>
                    <CardTitle>Executar Sincronização Manual</CardTitle>
                    <CardDescription>Escolha o tipo de processamento necessário.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {isSyncing && (
                      <div className="p-6 border rounded-xl bg-primary/5 space-y-4 animate-in slide-in-from-top-4">
                        <div className="flex justify-between items-end">
                          <div className="space-y-1">
                            <span className="text-sm font-bold text-primary flex items-center gap-2">
                              <Loader2 className="h-4 w-4 animate-spin" /> {syncStep}
                            </span>
                            <p className="text-xs text-muted-foreground italic">Isso pode levar alguns minutos dependendo do tamanho do seu diretório.</p>
                          </div>
                          <span className="text-2xl font-bold text-primary">{syncProgress}%</span>
                        </div>
                        <Progress value={syncProgress} className="h-3 shadow-inner" />
                      </div>
                    )}
                    
                    <div className="grid gap-4 md:grid-cols-2">
                      <Button variant="outline" className="h-32 flex-col gap-3 border-dashed border-2 hover:bg-blue-50/50 hover:border-blue-200 transition-all" onClick={() => handleSync('FULL')} disabled={isSyncing}>
                        <Database className="h-8 w-8 text-primary" />
                        <div className="text-center">
                          <p className="font-bold text-sm">Carga Completa (Full Sync)</p>
                          <p className="text-[10px] text-muted-foreground px-4">Verifica todos os usuários da organização do zero. Use para correções ou primeira execução.</p>
                        </div>
                      </Button>
                      <Button variant="outline" className="h-32 flex-col gap-3 border-dashed border-2 hover:bg-amber-50/50 hover:border-amber-200 transition-all" onClick={() => handleSync('DELTA')} disabled={isSyncing}>
                        <Zap className="h-8 w-8 text-amber-500" />
                        <div className="text-center">
                          <p className="font-bold text-sm">Incremental (Delta Sync)</p>
                          <p className="text-[10px] text-muted-foreground px-4">Processa apenas as alterações desde a última execução. Rápido e eficiente.</p>
                        </div>
                      </Button>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-slate-50/50 border-t p-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <Info className="h-4 w-4" />
                    A sincronização automática está ATIVA e roda a cada 1 hora.
                  </CardFooter>
                </Card>
              </TabsContent>

              <TabsContent value="rules">
                <Card>
                  <CardHeader>
                    <CardTitle>Regras de Negócio e Filtros</CardTitle>
                    <CardDescription>Controle quem entra no sistema patrimonial.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg bg-card shadow-sm">
                        <div className="space-y-0.5">
                          <Label className="text-base">Sincronizar apenas Ativos</Label>
                          <p className="text-xs text-muted-foreground">Ignora contas desabilitadas no Microsoft Entra ID.</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between p-4 border rounded-lg bg-card shadow-sm">
                        <div className="space-y-0.5">
                          <Label className="text-base">Política de Usuários Ausentes</Label>
                          <p className="text-xs text-muted-foreground">Se o usuário sumir da Microsoft, marcar como Inativo localmente.</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="space-y-2">
                        <Label>Filtrar por Domínios Corporativos</Label>
                        <div className="flex gap-2">
                          <Badge variant="secondary">nexus.com</Badge>
                          <Badge variant="secondary">nexus.onmicrosoft.com</Badge>
                          <Button variant="ghost" size="sm" className="h-6 text-[10px] underline">+ Adicionar</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="border-t pt-6">
                    <Button className="gap-2">Salvar Regras de Filtro</Button>
                  </CardFooter>
                </Card>
              </TabsContent>

              <TabsContent value="logs">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle>Logs de Execução</CardTitle>
                    <CardDescription>Rastreabilidade completa de todas as alterações na base de usuários.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border rounded-lg overflow-hidden shadow-sm">
                      <Table>
                        <TableHeader className="bg-slate-50/80">
                          <TableRow>
                            <TableHead className="text-xs font-bold">Data/Hora</TableHead>
                            <TableHead className="text-xs font-bold">Tipo</TableHead>
                            <TableHead className="text-xs font-bold text-center">Novos</TableHead>
                            <TableHead className="text-xs font-bold text-center">Atu.</TableHead>
                            <TableHead className="text-xs font-bold text-center">Erro</TableHead>
                            <TableHead className="text-xs font-bold">Status</TableHead>
                            <TableHead className="text-right text-xs font-bold">Detalhes</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {history.map((run) => (
                            <TableRow key={run.id} className="hover:bg-slate-50/50">
                              <TableCell className="text-xs font-mono">
                                {format(new Date(run.startDate), "dd/MM HH:mm", { locale: ptBR })}
                              </TableCell>
                              <TableCell>
                                <Badge variant="outline" className="text-[10px] uppercase font-bold">
                                  {run.syncType}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-center font-bold text-emerald-600 text-xs">{run.usersCreatedCount}</TableCell>
                              <TableCell className="text-center font-bold text-blue-600 text-xs">{run.usersUpdatedCount}</TableCell>
                              <TableCell className="text-center font-bold text-red-600 text-xs">{run.usersWithErrorCount}</TableCell>
                              <TableCell>
                                <Badge className={`text-[9px] ${run.status === 'SUCCESS' ? 'bg-emerald-500' : run.status === 'RUNNING' ? 'bg-blue-500' : 'bg-red-500'}`}>
                                  {run.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <ExternalLink className="h-3 w-3" />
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
        )}
      </div>
    </AuthenticatedLayout>
  );
}
