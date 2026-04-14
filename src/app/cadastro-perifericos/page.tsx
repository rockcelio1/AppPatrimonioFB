
"use client";

import { useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  Scan, 
  Plus, 
  Search, 
  Eye,
  Hash,
  Barcode,
  X
} from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

// Mock data based on the image
const MOCK_PERIPHERALS_LIST = [
  { id: 'p1', patrimony: 'PER-rato-1776892245102', category: 'Rato', brand: 'LogiTech', model: 'M185', serial: '-', status: 'available' },
  { id: 'p2', patrimony: 'PER-rato-1776892216302', category: 'Rato', brand: 'LogiTech', model: 'M185', serial: '-', status: 'available' },
  { id: 'p3', patrimony: 'PER-rato-1776892179602', category: 'Rato', brand: 'LogiTech', model: 'M185', serial: '-', status: 'available' },
  { id: 'p4', patrimony: 'PER-rato-1776892126319', category: 'Rato', brand: 'LogiTech', model: 'M185', serial: '-', status: 'available' },
  { id: 'p5', patrimony: 'PER-rato-1776892097176', category: 'Rato', brand: 'LogiTech', model: 'M185', serial: '-', status: 'available' },
  { id: 'p6', patrimony: 'PER-rato-1776892071090', category: 'Rato', brand: 'LogiTech', model: 'M185', serial: '-', status: 'available' },
];

export default function CadastroPerifericosPage() {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ 
      title: "Periférico cadastrado", 
      description: "O novo periférico foi registrado com sucesso." 
    });
    setIsDialogOpen(false);
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        {/* Header conforme Figura 1 */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="mt-1">
              <Clock className="h-6 w-6 text-slate-900" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">Cadastro de Periféricos</h1>
              <p className="text-sm text-muted-foreground">Gerencie periféricos com QR Code, código de barras, patrimônio e serial</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2 h-9">
              <Scan className="h-4 w-4" /> Escanear QR/Barras
            </Button>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white gap-2 h-9">
                  <Plus className="h-4 w-4" /> Novo Periférico
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" /> Novo Periferico
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSave} className="space-y-6 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="categoria" className="text-sm font-semibold">Categoria *</Label>
                    <Select required>
                      <SelectTrigger id="categoria" className="w-[200px] bg-white border-slate-200">
                        <SelectValue placeholder="Mouse" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mouse">Mouse</SelectItem>
                        <SelectItem value="teclado">Teclado</SelectItem>
                        <SelectItem value="monitor">Monitor</SelectItem>
                        <SelectItem value="headset">Headset</SelectItem>
                        <SelectItem value="webcam">Webcam</SelectItem>
                        <SelectItem value="adaptador">Adaptador</SelectItem>
                        <SelectItem value="cabo">Cabo</SelectItem>
                        <SelectItem value="suporte">Suporte</SelectItem>
                        <SelectItem value="outros">Outros</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="marca" className="text-sm font-semibold text-slate-700">Marca</Label>
                      <Input id="marca" placeholder="Ex: Logitech" className="bg-slate-50/50 border-slate-200" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="modelo" className="text-sm font-semibold text-slate-700">Modelo</Label>
                      <Input id="modelo" placeholder="Ex: M185" className="bg-slate-50/50 border-slate-200" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="patrimonio" className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                        <Hash className="h-3.5 w-3.5 text-slate-400" /> Patrimonio/Tombo
                      </Label>
                      <Input id="patrimonio" placeholder="Numero de patrimonio" className="bg-slate-50/50 border-slate-200" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="serial" className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                        <Barcode className="h-3.5 w-3.5 text-slate-400" /> Numero de Serie
                      </Label>
                      <Input id="serial" placeholder="Serial do periferico" className="bg-slate-50/50 border-slate-200" />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                      <Plus className="h-4 w-4" /> Cadastrar
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Busca e Filtros conforme Figura 1 */}
        <div className="bg-card border rounded-lg p-4 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar por patrimônio, QR Code, código de barras, serial, marca, modelo..." 
                className="pl-10 h-10 bg-slate-50/50 border-slate-200"
              />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Select>
                <SelectTrigger className="w-full md:w-[180px] h-10 border-slate-200">
                  <SelectValue placeholder="Todas as categorias" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as categorias</SelectItem>
                  <SelectItem value="mouse">Mouse</SelectItem>
                  <SelectItem value="teclado">Teclado</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full md:w-[180px] h-10 border-slate-200">
                  <SelectValue placeholder="Todos os status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="available">Em estoque</SelectItem>
                  <SelectItem value="assigned">Em uso</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Listagem conforme Figura 1 */}
        <div className="space-y-2">
          <div className="flex flex-col">
            <h2 className="text-sm font-semibold text-slate-900">Periféricos ( {MOCK_PERIPHERALS_LIST.length} )</h2>
            <p className="text-xs text-muted-foreground">Clique em um periférico para ver detalhes, trocar ou excluir</p>
          </div>
          
          <div className="border rounded-lg bg-card overflow-hidden">
            <Table>
              <TableHeader className="bg-slate-50/80">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-xs font-bold text-slate-700">Patrimônio</TableHead>
                  <TableHead className="text-xs font-bold text-slate-700">Categoria</TableHead>
                  <TableHead className="text-xs font-bold text-slate-700">Marca/Modelo</TableHead>
                  <TableHead className="text-xs font-bold text-slate-700">Serial</TableHead>
                  <TableHead className="text-xs font-bold text-slate-700">Status</TableHead>
                  <TableHead className="text-xs font-bold text-slate-700 text-right pr-6">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_PERIPHERALS_LIST.map((item) => (
                  <TableRow key={item.id} className="group cursor-pointer">
                    <TableCell className="text-[11px] font-medium text-slate-500">{item.patrimony}</TableCell>
                    <TableCell className="text-[11px] text-slate-600">{item.category}</TableCell>
                    <TableCell className="text-[11px] text-slate-600">{item.brand} {item.model}</TableCell>
                    <TableCell className="text-[11px] text-slate-600">{item.serial}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100 text-[10px] h-5">
                        Em estoque
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 group-hover:text-slate-900">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
