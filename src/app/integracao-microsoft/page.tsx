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
import { connectMicrosoftTenant, executeSync } from "@/services/microsoft-server";
import { MicrosoftSyncSettings, MicrosoftSyncRun } from "@/types/microsoft";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useDoc, useCollection } from "@/firebase/hooks";
import { useMemoFirebase, useUser } from "@/firebase/provider";
import { doc, collection, query, orderBy, limit } from "firebase/firestore";
import { getFirestore, errorEmitter, FirestorePermissionError } from "@/firebase";

export default function IntegracaoMicrosoftPage() {
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [syncStep, setSyncStep] = useState("");
  const [mounted, setMounted] = useState(false);
  const [isTestMode, setIsTestMode] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsTestMode(sessionStorage.getItem("isTestMode") === "true");
  }, []);

  // Gating de segurança: só busca dados reais se não for modo teste e tiver usuário autenticado e carregado
  const settingsRef = useMemoFirebase(() => {
    if (isTestMode || isUserLoading || !user) return null;
    return doc(getFirestore(), 'microsoftIntegrationSettings', 'default');
  }, [isTestMode, user, isUserLoading]);
  
  const { data: realSettings, isLoading: isLoadingSettings } = useDoc<MicrosoftSyncSettings>(settingsRef);

  const historyQuery = useMemoFirebase(() => {
    if (isTestMode || isUserLoading || !user) return null;
    return query(collection(getFirestore(), 'microsoftSyncRuns'), orderBy('startDate', 'desc'), limit(10));
  }, [isTestMode, user, isUserLoading]);
  
  const { data: realHistory, isLoading: isLoadingHistory } = useCollection<MicrosoftSyncRun>(historyQuery);

  // Dados simulados para o modo de teste
  const mockSettings: MicrosoftSyncSettings = {
    id: 'default',
    tenantId: 'simulated-tenant-id',
    tenantName: 'Organização de Simulação S.A.',
    isActive: true,
    autoSyncEnabled: true,
    primaryMatchKey: 'email',
    syncFilters: { activeOnly: true, domains: ['teste.com'], departments: [] }
  };

  const mockHistory: MicrosoftSyncRun[] = [
    {
      id: 'run_1',
      syncType: 'DELTA',
      startDate: new Date().toISOString(),
      status: 'SUCCESS',
      usersCreatedCount: 2,
      usersUpdatedCount: 15,
      usersDisabledCount: 0,
      usersIgnoredCount: 5,
      usersWithErrorCount: 0,
      triggeredByUserId: 'admin-sim'
    }
  ];

  const settings = isTestMode ? mockSettings : realSettings;
  const history = isTestMode ? mockHistory : realHistory;

  const handleConnect = async () => {
    if (isTestMode) {
      setIsConnecting(true);
      setSyncStep("Simulando conexão Microsoft...");
      await new Promise(r => setTimeout(r, 1500));
      setIsConnecting(false);
      toast({ title: "Modo Teste", description: "Conexão simulada com sucesso." });
      return;
    }

    setIsConnecting(true);
    setSyncStep("Abrindo login Microsoft...");
    
    try {
      await new Promise(r => setTimeout(r, 1000));
      setSyncStep("Autenticando administrador...");
      await new Promise(r => setTimeout(r, 1000));
      setSyncStep("Identificando Tenant...");
      
      await connectMicrosoftTenant(user?.uid || "admin-current");
      toast({ title: "Microsoft 365 Conectado", description: "Organização identificada com sucesso." });
    } catch (err: any) {
      if (err.message?.includes('permission') || err.code === 'permission-denied') {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          operation: 'write',
          path: 'microsoftIntegrationSettings/default'
        }));
      }
    } finally {
      setIsConnecting(false);
      setSyncStep("");
    }
  };

  const handleSync = async (type: 'FULL' | 'DELTA') => {
    setIsSyncing(true);
    setSyncProgress(0);
    
    try {
      const steps = [
        { p: 10, m: "Validando tokens..." },
        { p: 40, m: "Consultando Graph API..." },
        { p: 80, m: "Processando usuários..." },
        { p: 100, m: "Finalizado!" }
      ];

      for (const step of steps) {
        setSyncStep(step.m);
        setSyncProgress(step.p);
        await new Promise(r => setTimeout(r, 500));
      }

      if (!isTestMode) {
        await executeSync(type, user?.uid || "admin-current");
      }
      
      toast({ title: "Sincronização concluída", description: "Os usuários foram atualizados." });
    } catch (err: any) {
      if (err.message?.includes('permission') || err.code === 'permission-denied') {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          operation: 'create',
          path: 'microsoftSyncRuns'
        }));
      }
    } finally {
      setIsSyncing(false);
    }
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

        {isUserLoading && (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {!isUserLoading && isLoadingSettings && !isTestMode && (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {!isUserLoading && !settings?.isActive && !isTestMode && !isLoadingSettings && (
          <Card className="border-dashed border-2 bg-muted/20">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                <Cloud className="h-10 w-10 text-primary" />
              </div>
              <div className="max-w-md space-y-2">
                <h2 className="text-2xl font-bold">Conectar Microsoft 365</h2>
                <p className="text-muted-foreground italic">
                  Autorize o acesso ao seu diretório corporativo para iniciar a sincronização de ativos.
                </p>
              </div>
              <Button size="lg" className="px-12 gap-2 h-14 text-lg shadow-xl" onClick={handleConnect} disabled={isConnecting}>
                {isConnecting ? <Loader2 className="h-5 w-5 animate-spin" /> : <ShieldCheck className="h-5 w-5" />}
                {isConnecting ? syncStep : "Conectar Microsoft 365"}
              </Button>
            </CardContent>
          </Card>
        )}

        {!isUserLoading && (settings?.isActive || isTestMode) && (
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
                      <CardTitle className="text-lg">Organização</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <Label className="text-[10px] text-muted-foreground uppercase font-bold">Empresa</Label>
                          <p className="font-semibold">{settings?.tenantName}</p>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-[10px] text-muted-foreground uppercase font-bold">Status</Label>
                          <p className="text-emerald-600 font-bold flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Ativo</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-primary text-white">
                    <CardHeader><CardTitle className="text-lg">Sincronização</CardTitle></CardHeader>
                    <CardContent className="text-center py-4">
                      <p className="text-xs opacity-80 font-bold uppercase">Automática</p>
                      <p className="text-3xl font-bold my-2">Ativa</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="sync">
                <Card>
                  <CardHeader>
                    <CardTitle>Executar Sincronização</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {isSyncing && (
                      <div className="p-6 border rounded-xl bg-primary/5 space-y-4">
                        <div className="flex justify-between items-end">
                          <span className="text-sm font-bold text-primary flex items-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin" /> {syncStep}
                          </span>
                          <span className="text-2xl font-bold text-primary">{syncProgress}%</span>
                        </div>
                        <Progress value={syncProgress} className="h-3 shadow-inner" />
                      </div>
                    )}
                    <div className="grid gap-4 md:grid-cols-2">
                      <Button variant="outline" className="h-32 flex-col gap-3 border-dashed border-2" onClick={() => handleSync('FULL')} disabled={isSyncing}>
                        <Database className="h-8 w-8 text-primary" />
                        <span className="font-bold">Carga Completa</span>
                      </Button>
                      <Button variant="outline" className="h-32 flex-col gap-3 border-dashed border-2" onClick={() => handleSync('DELTA')} disabled={isSyncing}>
                        <Zap className="h-8 w-8 text-amber-500" />
                        <span className="font-bold">Incremental</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="logs">
                <Card>
                  <CardHeader><CardTitle>Logs Recentes</CardTitle></CardHeader>
                  <CardContent>
                    <div className="border rounded-lg overflow-hidden">
                      <Table>
                        <TableHeader className="bg-slate-50">
                          <TableRow>
                            <TableHead className="text-xs">Data/Hora</TableHead>
                            <TableHead className="text-xs">Tipo</TableHead>
                            <TableHead className="text-xs text-center">Novos</TableHead>
                            <TableHead className="text-xs text-center">Atu.</TableHead>
                            <TableHead className="text-xs">Status</TableHead>
                            <TableHead className="text-right text-xs">Ações</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {history && history.length > 0 ? history.map((run) => (
                            <TableRow key={run.id}>
                              <TableCell className="text-xs font-mono">
                                {format(new Date(run.startDate), "dd/MM HH:mm", { locale: ptBR })}
                              </TableCell>
                              <TableCell><Badge variant="outline" className="text-[10px]">{run.syncType}</Badge></TableCell>
                              <TableCell className="text-center font-bold text-emerald-600 text-xs">{run.usersCreatedCount}</TableCell>
                              <TableCell className="text-center font-bold text-blue-600 text-xs">{run.usersUpdatedCount}</TableCell>
                              <TableCell>
                                <Badge className={`text-[9px] ${run.status === 'SUCCESS' ? 'bg-emerald-500' : 'bg-blue-500'}`}>
                                  {run.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                <Button variant="ghost" size="icon" className="h-8 w-8"><ExternalLink className="h-3 w-3" /></Button>
                              </TableCell>
                            </TableRow>
                          )) : (
                            <TableRow>
                              <TableCell colSpan={6} className="text-center py-10 text-muted-foreground italic text-xs">
                                Nenhum log de sincronização encontrado.
                              </TableCell>
                            </TableRow>
                          )}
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