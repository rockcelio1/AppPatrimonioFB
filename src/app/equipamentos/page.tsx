
"use client";

import { useState, useEffect } from "react";
import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  History, 
  Trash2,
  QrCode,
  Download,
  DatabaseZap
} from "lucide-react";
import Link from "next/link";
import { MOCK_EQUIPMENT } from "@/services/mock-data";

export default function EquipamentosPage() {
  const [isTestMode, setIsTestMode] = useState(false);
  const [equipment, setEquipment] = useState<any[]>([]);

  useEffect(() => {
    const testMode = sessionStorage.getItem("isTestMode") === "true";
    setIsTestMode(testMode);
    
    // Se estiver em modo de teste, começa com lista vazia para simular isolamento
    // Caso queira mostrar alguns dados falsos, pode usar o MOCK_EQUIPMENT
    if (testMode) {
      setEquipment([]);
    } else {
      setEquipment(MOCK_EQUIPMENT);
    }
  }, []);

  const statusMap = {
    available: { label: "Disponível", color: "bg-green-100 text-green-700 border-green-200" },
    assigned: { label: "Emprestado", color: "bg-blue-100 text-blue-700 border-blue-200" },
    maintenance: { label: "Manutenção", color: "bg-amber-100 text-amber-700 border-amber-200" },
    deprecated: { label: "Baixado", color: "bg-red-100 text-red-700 border-red-200" },
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Equipamentos</h1>
            <p className="text-muted-foreground">Gerencie o inventário completo de ativos da empresa.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Exportar
            </Button>
            <Button className="gap-2" asChild>
              <Link href="/cadastro-equipamentos">
                <Plus className="h-4 w-4" />
                Novo Equipamento
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Pesquisar por patrimônio, serial, marca..."
              className="pl-8 bg-card"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filtros
            </Button>
            <Button variant="secondary" className="gap-2">
              <QrCode className="h-4 w-4" />
              Escanear
            </Button>
          </div>
        </div>

        <div className="border rounded-xl bg-card overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[120px]">Patrimônio</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Marca/Modelo</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Localização</TableHead>
                <TableHead>Usuário</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {equipment.length > 0 ? (
                equipment.map((eq) => (
                  <TableRow key={eq.id}>
                    <TableCell className="font-bold text-primary">{eq.patrimonyNumber}</TableCell>
                    <TableCell>{eq.category}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{eq.brand}</span>
                        <span className="text-xs text-muted-foreground">{eq.model}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={statusMap[eq.status as keyof typeof statusMap].color}>
                        {statusMap[eq.status as keyof typeof statusMap].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{eq.location}</TableCell>
                    <TableCell className="text-sm">
                      {eq.currentUser ? "João Silva" : "-"}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem className="gap-2">
                            <Eye className="h-4 w-4" /> Visualizar
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Edit className="h-4 w-4" /> Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-destructive">
                            <Trash2 className="h-4 w-4" /> Excluir
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center text-muted-foreground italic">
                    {isTestMode ? (
                      <div className="flex flex-col items-center gap-2">
                        <DatabaseZap className="h-8 w-8 opacity-20" />
                        <p>Modo de Teste: Nenhum dado real exibido.</p>
                        <Button variant="link" asChild className="text-xs">
                          <Link href="/cadastro-equipamentos">Experimente cadastrar um novo ativo</Link>
                        </Button>
                      </div>
                    ) : (
                      "Nenhum equipamento encontrado."
                    )}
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
