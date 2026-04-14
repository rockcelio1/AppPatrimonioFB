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
  LogOut,
  TrendingUp,
  ArrowUpRight,
  Monitor,
  Package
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
  Cell,
  AreaChart,
  Area,
  defs,
  linearGradient
} from "recharts";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";

const dataSummary = [
  { name: 'Jan', equipments: 400, loans: 240 },
  { name: 'Fev', equipments: 300, loans: 139 },
  { name: 'Mar', equipments: 600, loans: 980 },
  { name: 'Abr', equipments: 800, loans: 390 },
  { name: 'Mai', equipments: 500, loans: 480 },
  { name: 'Jun', equipments: 900, loans: 380 },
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
      <div className="flex flex-col gap-8 animate-in fade-in duration-700">
        {/* Header com Boas-vindas e Logout */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 bg-gradient-to-r from-slate-900 to-slate-500 bg-clip-text text-transparent">
              Dashboard de Ativos
            </h1>
            <p className="text-muted-foreground flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              Status atualizado em tempo real do seu inventário.
            </p>
          </div>
          <Button 
            variant="outline" 
            className="group gap-2 text-destructive border-destructive/20 hover:bg-destructive hover:text-white transition-all duration-300 shadow-sm"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 group-hover:rotate-12 transition-transform" />
            Sair do Sistema
          </Button>
        </div>

        {/* Stats Grid com Animação Slide-up */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 animate-in slide-in-from-bottom-4 duration-500 delay-150">
          <Link href="/equipamentos">
            <Card className="hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-8 -mt-8 group-hover:bg-primary/10 transition-colors" />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-bold uppercase text-slate-500 tracking-wider">Equipamentos</CardTitle>
                <div className="p-2 bg-primary/10 rounded-lg group-hover:scale-110 transition-transform">
                  <Laptop className="h-4 w-4 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">2,150</div>
                <div className="flex items-center gap-1 mt-1">
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 text-[10px] py-0 border-emerald-100">
                    +12% este mês
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/emprestimos">
            <Card className="hover:ring-2 hover:ring-accent/20 transition-all cursor-pointer group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full -mr-8 -mt-8 group-hover:bg-accent/10 transition-colors" />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-bold uppercase text-slate-500 tracking-wider">Empréstimos Ativos</CardTitle>
                <div className="p-2 bg-accent/10 rounded-lg group-hover:scale-110 transition-transform">
                  <Handshake className="h-4 w-4 text-blue-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">184</div>
                <p className="text-[10px] text-amber-600 font-semibold mt-1 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" /> 9 vencendo em breve
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/manutencao">
            <Card className="hover:ring-2 hover:ring-slate-200 transition-all cursor-pointer group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-slate-100 rounded-full -mr-8 -mt-8" />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-bold uppercase text-slate-500 tracking-wider">Em Manutenção</CardTitle>
                <div className="p-2 bg-slate-100 rounded-lg group-hover:scale-110 transition-transform">
                  <Hammer className="h-4 w-4 text-slate-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">12</div>
                <div className="flex items-center gap-1 mt-1">
                  <Badge variant="outline" className="text-[10px] py-0">3 para hoje</Badge>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/relatorios">
            <Card className="hover:ring-2 hover:ring-destructive/20 transition-all cursor-pointer group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-destructive/5 rounded-full -mr-8 -mt-8" />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-bold uppercase text-slate-500 tracking-wider">Garantias</CardTitle>
                <div className="p-2 bg-destructive/10 rounded-lg group-hover:scale-110 transition-transform">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">45</div>
                <p className="text-[10px] text-muted-foreground mt-1 tracking-tight">Vencimento em 30 dias</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 md:grid-cols-7 animate-in slide-in-from-bottom-4 duration-500 delay-300">
          <Card className="md:col-span-4 overflow-hidden border-none shadow-lg">
            <CardHeader className="pb-2 border-b bg-slate-50/50">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Crescimento do Patrimônio</CardTitle>
                  <CardDescription>Movimentação mensal de ativos e empréstimos.</CardDescription>
                </div>
                <TrendingUp className="h-5 w-5 text-emerald-500" />
              </div>
            </CardHeader>
            <CardContent className="h-[350px] pt-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dataSummary}>
                  <defs>
                    <linearGradient id="colorEq" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2259CD" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2259CD" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorLo" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#55CCE4" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#55CCE4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '12px', 
                      border: 'none', 
                      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                      padding: '12px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="equipments" 
                    stroke="#2259CD" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorEq)" 
                    name="Equipamentos"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="loans" 
                    stroke="#55CCE4" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorLo)" 
                    name="Empréstimos"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="md:col-span-3 border-none shadow-lg">
            <CardHeader className="pb-2 border-b bg-slate-50/50">
              <CardTitle className="text-lg">Ativos por Categoria</CardTitle>
              <CardDescription>Distribuição atual do inventário.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center pt-6">
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={90}
                      paddingAngle={8}
                      dataKey="value"
                      stroke="none"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} cornerRadius={10} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 mt-4 w-full px-4">
                {categoryData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between group">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-xs font-semibold text-slate-600 group-hover:text-primary transition-colors">{item.name}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Recent Activity */}
        <div className="grid gap-6 md:grid-cols-2 animate-in slide-in-from-bottom-4 duration-500 delay-500">
          <Card className="border-none shadow-lg">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="flex items-center gap-2 text-lg">
                <ArrowUpRight className="h-5 w-5 text-primary" />
                Ações Rápidas
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 pt-6">
              <Button asChild variant="outline" className="h-24 flex-col gap-2 border-slate-100 hover:border-primary/50 hover:bg-primary/5 transition-all group shadow-sm">
                <Link href="/cadastro-equipamentos">
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:scale-110 transition-transform">
                    <PlusCircle className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-xs font-bold text-slate-700">Novo Ativo</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-24 flex-col gap-2 border-slate-100 hover:border-blue-500/50 hover:bg-blue-50 transition-all group shadow-sm">
                <Link href="/novo-emprestimo">
                  <div className="p-2 bg-blue-100 rounded-lg group-hover:scale-110 transition-transform">
                    <Handshake className="h-5 w-5 text-blue-600" />
                  </div>
                  <span className="text-xs font-bold text-slate-700">Empréstimo</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-24 flex-col gap-2 border-slate-100 hover:border-purple-500/50 hover:bg-purple-50 transition-all group shadow-sm">
                <Link href="/conferencia">
                  <div className="p-2 bg-purple-100 rounded-lg group-hover:scale-110 transition-transform">
                    <ScanQrCode className="h-5 w-5 text-purple-600" />
                  </div>
                  <span className="text-xs font-bold text-slate-700">Conferência</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-24 flex-col gap-2 border-slate-100 hover:border-emerald-500/50 hover:bg-emerald-50 transition-all group shadow-sm">
                <Link href="/importar-dados">
                  <div className="p-2 bg-emerald-100 rounded-lg group-hover:scale-110 transition-transform">
                    <Upload className="h-5 w-5 text-emerald-600" />
                  </div>
                  <span className="text-xs font-bold text-slate-700">Importação</span>
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b bg-slate-50/50">
              <CardTitle className="flex items-center gap-2 text-lg">
                <History className="h-5 w-5 text-primary" />
                Histórico Recente
              </CardTitle>
              <Button variant="ghost" size="sm" asChild className="text-primary font-bold hover:bg-primary/10">
                <Link href="/auditoria">Ver tudo</Link>
              </Button>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                {[
                  { user: "Admin", action: "Criou Equipamento", entity: "PAT0099", date: "10 min atrás", icon: Package, color: "text-blue-600", bg: "bg-blue-100" },
                  { user: "Tec. Carlos", action: "Abriu Manutenção", entity: "PAT0021", date: "1 hora atrás", icon: Hammer, color: "text-amber-600", bg: "bg-amber-100" },
                  { user: "Admin", action: "Aprovou Empréstimo", entity: "JOÃO SILVA", date: "2 horas atrás", icon: Handshake, color: "text-emerald-600", bg: "bg-emerald-100" },
                  { user: "Sist. Import", action: "Lote Equipamentos", entity: "23 itens", date: "Ontem", icon: Upload, color: "text-purple-600", bg: "bg-purple-100" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 text-sm group hover:translate-x-1 transition-transform cursor-default">
                    <div className={`p-2 rounded-lg ${item.bg} ${item.color} shrink-0`}>
                      <item.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 space-y-0.5">
                      <p className="font-bold text-slate-900 leading-none">
                        {item.user} <span className="font-normal text-muted-foreground">{item.action}</span> {item.entity}
                      </p>
                      <p className="text-[10px] text-slate-400 font-medium">{item.date}</p>
                    </div>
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
