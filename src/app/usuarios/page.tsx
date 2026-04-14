
"use client";

import { useState, useEffect } from "react";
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
  Plus, 
  Search, 
  UserPlus, 
  Building2,
  Trash2,
  Edit,
  Cloud,
  DatabaseZap,
  Loader2
} from "lucide-react";
import { MOCK_USERS } from "@/services/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { useCollection } from "@/firebase/hooks";
import { useMemoFirebase, useUser } from "@/firebase/provider";
import { collection, query, limit } from "firebase/firestore";
import { getFirestore } from "@/firebase";
import { User } from "@/types";

export default function UsuariosPage() {
  const { user: currentUser } = useUser();
  const [isTestMode, setIsTestMode] = useState(false);

  useEffect(() => {
    setIsTestMode(sessionStorage.getItem("isTestMode") === "true");
  }, []);

  // Gating: só busca usuários reais se não estiver em modo teste
  const usersQuery = useMemoFirebase(() => {
    if (isTestMode || !currentUser) return null;
    return query(collection(getFirestore(), 'users'), limit(50));
  }, [isTestMode, currentUser]);

  const { data: realUsers, isLoading } = useCollection<User>(usersQuery);

  const users = isTestMode ? MOCK_USERS : realUsers;

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Gestão de Usuários</h1>
            <p className="text-muted-foreground">Administre perfis, acessos e vinculações de ativos aos colaboradores.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" asChild>
              <Link href="/integracao-microsoft">
                <Cloud className="h-4 w-4 text-primary" />
                Sincronizar M365
              </Link>
            </Button>
            <Button className="gap-2">
              <UserPlus className="h-4 w-4" />
              Cadastrar Usuário
            </Button>
          </div>
        </div>

        {isTestMode && (
          <Badge variant="outline" className="w-fit bg-amber-50 text-amber-700 border-amber-200 gap-2 py-1 px-3">
            <DatabaseZap className="h-3 w-3" /> Modo de Teste Ativo: Visualizando dados simulados
          </Badge>
        )}

        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Buscar por nome, matrícula, departamento..." className="pl-8" />
          </div>
        </div>

        <div className="border rounded-xl bg-card overflow-hidden">
          {isLoading && !isTestMode ? (
            <div className="flex items-center justify-center h-32">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="w-[80px]"></TableHead>
                  <TableHead>Nome / Matrícula</TableHead>
                  <TableHead>Departamento</TableHead>
                  <TableHead>Cargo</TableHead>
                  <TableHead>Perfil</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users && users.length > 0 ? users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <Avatar className="h-10 w-10 border">
                        <AvatarImage src={`https://picsum.photos/seed/${user.id}/40/40`} />
                        <AvatarFallback>{user.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold">{user.name}</span>
                        <span className="text-xs text-muted-foreground">{user.registrationNumber}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-sm">
                        <Building2 className="h-3 w-3 text-muted-foreground" />
                        {user.department}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{user.position}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize bg-slate-100">
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={user.status === 'active' ? "bg-green-500" : "bg-red-500"}>
                        {user.status === 'active' ? "Ativo" : "Inativo"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4 text-primary" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-10 text-muted-foreground italic text-xs">
                      Nenhum usuário encontrado.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
