
"use client";

import AuthenticatedLayout from "@/components/layout/authenticated-layout";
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
  Plus, 
  Search, 
  Handshake, 
  Calendar, 
  FileText,
  User,
  Laptop
} from "lucide-react";
import Link from "next/link";
import { MOCK_LOANS } from "@/services/mock-data";

export default function EmprestimosPage() {
  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Handshake className="h-8 w-8 text-primary" />
              Empréstimos Ativos
            </h1>
            <p className="text-muted-foreground">Monitore ativos sob responsabilidade de colaboradores.</p>
          </div>
          <Button className="gap-2" asChild>
            <Link href="/novo-emprestimo">
              <Plus className="h-4 w-4" />
              Novo Empréstimo
            </Link>
          </Button>
        </div>

        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Filtrar por usuário ou patrimônio..." className="pl-8" />
          </div>
        </div>

        <div className="border rounded-xl bg-card overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Responsável</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Data Saída</TableHead>
                <TableHead>Previsão Devolução</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_LOANS.map((loan) => (
                <TableRow key={loan.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-semibold">João Silva</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Laptop className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">PAT0001 (Dell Latitude)</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{loan.loanDate}</TableCell>
                  <TableCell className="text-sm">{loan.expectedReturnDate}</TableCell>
                  <TableCell>
                    <Badge className="bg-blue-500">Ativo</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" className="gap-2">
                        <FileText className="h-3 w-3" /> Termo
                      </Button>
                      <Button variant="secondary" size="sm">Devolver</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
