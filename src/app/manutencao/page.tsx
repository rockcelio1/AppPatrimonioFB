
"use client";

import { useState, useMemo, useEffect } from "react";
import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  Hammer, 
  Plus, 
  Search, 
  Calendar, 
  Building2, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  MoreHorizontal,
  Eye,
  FileText
} from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter,
  DialogTrigger
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MOCK_MAINTENANCE, MOCK_EQUIPMENT } from "@/services/mock-data";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function ManutencaoPage() {
  const { toast } = useToast();
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState("");
  const [isNewMaintenanceOpen, setIsNewMaintenanceOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredMaintenance = useMemo(() => {
    return MOCK_MAINTENANCE.filter(m => {
      const matchesFilter = filter === 'all' || m.status === filter;
      const equipment = MOCK_EQUIPMENT.find(e => e.id === m.equipmentId);
      const matchesSearch = searchTerm === "" || 
        m.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        equipment?.patrimonyNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        equipment?.model.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchTerm]);

  const counts = useMemo(() => ({
    total: MOCK_MAINTENANCE.length,
    open: MOCK_MAINTENANCE.filter(m => m.status === 'open').length,
    inProgress: MOCK_MAINTENANCE.filter(m => m.status === 'in_progress').length,
    completed: MOCK_MAINTENANCE.filter(m => m.status === 'completed').length,
  }), []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Manutenção registrada",
      description: "A ordem de serviço foi aberta com sucesso.",
    });
    setIsNewMaintenanceOpen(false);
  };

  const statusMap = {
    open: { label: "Aberta", color: "bg-red-100 text-red-700 border-red-200", icon: AlertCircle },
    in_progress: { label: "Em Andamento", color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
    completed: { label: "Concluída", color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle2 },
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Hammer className="h-8 w-8 text-primary" />
              Manutenção
            </h1>
            <p className="text-sm text-muted-foreground">Controle de reparos, preventivas e chamados técnicos</p>
          </div>
          <Dialog open={isNewMaintenanceOpen} onOpenChange={setIsNewMaintenanceOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4" /> Nova Manutenção
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Abrir Ordem de Serviço</DialogTitle>
                <DialogDescription>Registre um novo chamado técnico para um equipamento do patrimônio.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSave} className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="equipment">Equipamento *</Label>
                    <Select required>
                      <SelectTrigger id="equipment">
                        <SelectValue placeholder="Selecione o ativo" />
                      </SelectTrigger>
                      <SelectContent>
                        {MOCK_EQUIPMENT.map(eq => (
                          <SelectItem key={eq.id} value={eq.id}>
                            {eq.patrimonyNumber} - {eq.brand} {eq.model}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Empresa / Técnico *</Label>
                    <Input id="company" placeholder="Ex: Dell Assistência" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="problem">Descrição do Problema *</Label>
                  <Textarea id="problem" placeholder="Descreva detalhadamente o defeito ou motivo da preventiva..." className="min-h-[100px]" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="entry">Data de Entrada</Label>
                    <Input id="entry" type="date" defaultValue={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="labor">Mão de Obra (R$)</Label>
                    <Input id="labor" type="number" step="0.01" placeholder="0,00" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="parts">Peças (R$)</Label>
                    <Input id="parts" type="number" step="0.01" placeholder="0,00" />
                  </div>
                </div>
                <DialogFooter className="pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsNewMaintenanceOpen(false)}>Cancelar</Button>
                  <Button type="submit" className="bg-blue-600">Abrir Chamado</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Indicadores */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { id: 'all', label: 'TOTAL', count: counts.total, color: 'border-l-slate-400', active: filter === 'all' },
            { id: 'open', label: 'ABERTAS', count: counts.open, color: 'border-l-red-500 text-red-600', active: filter === 'open' },
            { id: 'in_progress', label: 'EM ANDAMENTO', count: counts.inProgress, color: 'border-l-amber-500 text-amber-600', active: filter === 'in_progress' },
            { id: 'completed', label: 'CONCLUÍDAS', count: counts.completed, color: 'border-l-emerald-500 text-emerald-600', active: filter === 'completed' },
          ].map((item) => (
            <Card 
              key={item.id}
              className={cn(
                "border-l-4 cursor-pointer transition-all hover:scale-[1.02]",
                item.color,
                item.active ? "bg-muted/50 ring-1 ring-primary/10" : ""
              )}
              onClick={() => setFilter(item.id)}
            >
              <CardContent className="p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">{item.label}</p>
                <h3 className="text-2xl font-bold mt-1">{item.count}</h3>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Busca */}
        <div className="bg-white border rounded-lg p-3 shadow-sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Buscar por empresa, patrimônio ou modelo..." 
              className="pl-10 h-10 border-slate-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Listagem */}
        <div className="border rounded-xl bg-card overflow-hidden shadow-sm">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="font-bold text-slate-700">Equipamento</TableHead>
                <TableHead className="font-bold text-slate-700">Empresa / Técnico</TableHead>
                <TableHead className="font-bold text-slate-700">Entrada</TableHead>
                <TableHead className="font-bold text-slate-700">Status</TableHead>
                <TableHead className="font-bold text-slate-700">Custo Total</TableHead>
                <TableHead className="text-right font-bold text-slate-700">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMaintenance.length > 0 ? (
                filteredMaintenance.map((m) => {
                  const eq = MOCK_EQUIPMENT.find(e => e.id === m.equipmentId);
                  const StatusIcon = statusMap[m.status].icon;
                  
                  return (
                    <TableRow key={m.id} className="hover:bg-slate-50/50">
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900">{eq?.patrimonyNumber}</span>
                          <span className="text-[10px] text-muted-foreground">{eq?.brand} {eq?.model}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-3 w-3 text-slate-400" />
                          <span className="text-sm">{m.companyName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3 text-slate-400" />
                          <span className="text-xs">
                            {mounted ? new Date(m.entryDate).toLocaleDateString('pt-BR') : "--/--/----"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn("text-[10px] gap-1 px-2", statusMap[m.status].color)}>
                          <StatusIcon className="h-3 w-3" />
                          {statusMap[m.status].label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 font-mono text-sm">
                          <span className="text-slate-400">R$</span>
                          <span className="font-bold">{m.totalCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Eye className="h-4 w-4 text-slate-500" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <FileText className="h-4 w-4 text-blue-500" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10 text-muted-foreground italic text-xs">
                    Nenhum registro de manutenção encontrado.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
