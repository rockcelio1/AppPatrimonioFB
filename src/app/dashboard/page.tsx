"use client";

import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Laptop, 
  Handshake, 
  Hammer, 
  AlertTriangle,
  Activity,
  History,
  PlusCircle,
  ScanQrCode,
  Upload,
  LogOut
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from "recharts";
import Link from "next/link";
import { useRouter } from "next/navigation";

const dataSummary = [
  { name: 'Jan', equipments: 400, loans: 240 },
  { name: 'Fev', equipments: 300, loans: 139 },
  { name: 'Mar', equipments: 200, loans: 980 },
  { name: 'Abr', equipments: 278, loans: 390 },
  { name: 'Mai', equipments: 189, loans: 480 },
  { name: 'Jun', equipments: 239, loans: 380 },
];

const categoryData = [
  { name: 'Laptops', value: 450, color: '#2259CD' },
  { name: 'Monitores', value: 300, color: '#55CCE4' },
  { name: 'Periféricos', value: 1200, color: '#94a3b8' },
  { name: 'Móveis', value: 200, color: '#1e293b' },
];

export default function DashboardPage() {
  const router = useRouter();

  const handleLogout = () => {
    sessionStorage.clear();
    router.push("/login");
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard Geral</h1>
            <p className="text-muted-foreground">Bem-vindo ao sistema de Patrimônio. Visão geral do inventário e operações.</p>
          </div>
          <Button 
            variant="outline" 
            className="gap-2 text-destructive border-destructive/20 hover:bg-destructive/10 hover:text-destructive transition-all"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            Sair do Sistema
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Link href="/equipamentos">
            <Card className="hover:border-primary transition-colors cursor-pointer group">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total de Equipamentos</CardTitle>
                <Laptop className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2,150</div>
                <p className="text-xs text-muted-foreground">+12 novos este mês</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/emprestimos">
            <Card className="hover:border-primary transition-colors cursor-pointer group">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Empréstimos Ativos</CardTitle>
                <Handshake className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">184</div>
                <p className="text-xs text-muted-foreground">9 vencendo em breve</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/manutencao">
            <Card className="hover:border-primary transition-colors cursor-pointer group">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Em Manutenção</CardTitle>
                <Hammer className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">3 entregas previstas hoje</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/relatorios">
            <Card className="hover:border-destructive transition-colors cursor-pointer group">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Garantias Vencendo</CardTitle>
                <AlertTriangle className="h-4 w-4 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">45</div>
                <p className="text-xs text-muted-foreground">Próximos 30 dias</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Charts & Activity */}
        <div className="grid gap-6 md:grid-cols-7">
          <Card className="md:col-span-4">
            <CardHeader>
              <CardTitle>Crescimento do Patrimônio</CardTitle>
              <CardDescription>Movimentação de novos ativos e empréstimos por mês.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dataSummary}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="equipments" fill="#2259CD" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="loans" fill="#55CCE4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="md:col-span-3">
            <CardHeader>
              <CardTitle>Ativos por Categoria</CardTitle>
              <CardDescription>Distribuição percentual do inventário.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-2 w-full text-xs">
                {categoryData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="font-medium">{item.name}</span>
                    <span className="text-muted-foreground ml-auto">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Recent Activity */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Ações Rápidas
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <Button asChild variant="outline" className="justify-start gap-2 h-16 border-dashed">
                <Link href="/cadastro-equipamentos">
                  <PlusCircle className="h-5 w-5 text-primary" />
                  Novo Equipamento
                </Link>
              </Button>
              <Button asChild variant="outline" className="justify-start gap-2 h-16 border-dashed">
                <Link href="/novo-emprestimo">
                  <Handshake className="h-5 w-5 text-primary" />
                  Novo Empréstimo
                </Link>
              </Button>
              <Button asChild variant="outline" className="justify-start gap-2 h-16 border-dashed">
                <Link href="/conferencia">
                  <ScanQrCode className="h-5 w-5 text-primary" />
                  Conferência Rápida
                </Link>
              </Button>
              <Button asChild variant="outline" className="justify-start gap-2 h-16 border-dashed">
                <Link href="/importar-dados">
                  <Upload className="h-5 w-5 text-primary" />
                  Importar Lote
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5 text-primary" />
                Auditoria Recente
              </CardTitle>
              <Button variant="link" size="sm" asChild>
                <Link href="/auditoria">Ver tudo</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { user: "Admin", action: "Criou Equipamento", entity: "PAT0099", date: "10 min atrás" },
                  { user: "Tec. Carlos", action: "Abriu Manutenção", entity: "PAT0021", date: "1 hora atrás" },
                  { user: "Admin", action: "Aprovou Empréstimo", entity: "JOÃO SILVA", date: "2 horas atrás" },
                  { user: "Sist. Import", action: "Lote Equipamentos", entity: "23 itens", date: "Ontem" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-sm">
                    <div className="w-2 h-2 rounded-full bg-primary/40 shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium">{item.user} <span className="font-normal text-muted-foreground">{item.action}</span> {item.entity}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{item.date}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
