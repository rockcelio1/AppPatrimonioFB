
"use client";

import { useState } from "react";
import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowLeft, 
  Search, 
  Laptop, 
  User, 
  Handshake, 
  ChevronUp, 
  ChevronDown 
} from "lucide-react";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function NovoEmprestimoPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  const handleConfirm = () => {
    toast({
      title: "Empréstimo registrado",
      description: "O termo de responsabilidade foi gerado com sucesso.",
    });
    router.push("/emprestimos");
  };

  return (
    <AuthenticatedLayout>
      <div className="max-w-4xl mx-auto space-y-6 pb-20">
        {/* Header */}
        <div className="flex flex-col gap-1">
          <Link 
            href="/emprestimos" 
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors w-fit"
          >
            <ArrowLeft className="h-3 w-3" /> Voltar
          </Link>
          <div className="flex items-center gap-2">
            <Handshake className="h-6 w-6 text-slate-900" />
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Novo Empréstimo</h1>
          </div>
          <p className="text-xs text-muted-foreground">Registrar a entrega do equipamento para um usuário</p>
        </div>

        {/* 1. Selecione o Equipamento */}
        <Card className="shadow-sm border-slate-200">
          <CardHeader className="py-4 bg-slate-50/50 border-b">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-200 text-[10px]">1</span>
              Selecione o Equipamento
            </CardTitle>
            <p className="text-[10px] text-muted-foreground">Apenas equipamentos disponíveis em estoque</p>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input 
                placeholder="Buscar por patrimônio, marca, modelo, série..." 
                className="pl-10 h-10 bg-white border-slate-200 text-sm"
              />
            </div>
            <div className="border rounded-md overflow-hidden bg-white">
              <ScrollArea className="h-[180px]">
                <div className="divide-y divide-slate-100">
                  {[
                    { id: 'e1', code: '002081', brand: 'Dell Inc.', type: 'Laptop', serial: '1STag', tag: '-' },
                    { id: 'e2', code: '002180', brand: 'Dell Inc.', type: 'Desktop', serial: 'SN2180A2021', tag: 'D6XQ3R2/BRCNMEB2021/..' },
                    { id: 'e3', code: '002282', brand: 'Dell Inc.', type: 'Desktop', serial: 'SN2282A2021', tag: 'D6XQ3R2/BRCNMEB2021/..' },
                  ].map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => setSelectedEquipment(item.code)}
                      className={`p-3 cursor-pointer transition-colors flex items-center justify-between hover:bg-slate-50 ${selectedEquipment === item.code ? 'bg-blue-50/50' : ''}`}
                    >
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-slate-900">{item.code} - {item.brand}</p>
                        <p className="text-[10px] text-muted-foreground italic">
                          {item.type} | Serial: {item.serial} | Tag: {item.tag}
                        </p>
                      </div>
                      {item.id === 'e1' && <ChevronUp className="h-4 w-4 text-slate-400" />}
                      {item.id === 'e3' && <ChevronDown className="h-4 w-4 text-slate-400" />}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </CardContent>
        </Card>

        {/* 2. Selecione o Usuário */}
        <Card className="shadow-sm border-slate-200">
          <CardHeader className="py-4 bg-slate-50/50 border-b">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-200 text-[10px]">2</span>
              Selecione o Usuário
            </CardTitle>
            <p className="text-[10px] text-muted-foreground">Usuário que receberá o equipamento</p>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input 
                placeholder="Buscar por nome ou e-mail..." 
                className="pl-10 h-10 bg-white border-slate-200 text-sm"
              />
            </div>
            <div className="border rounded-md overflow-hidden bg-white">
              <ScrollArea className="h-[180px]">
                <div className="divide-y divide-slate-100">
                  {[
                    { id: 'u1', name: 'Célio Cruz Silva', email: 'celiofaria1@hotmail.com' },
                    { id: 'u2', name: 'Célio da Cruz Silva', email: 'celiofaria1@gmail.com' },
                    { id: 'u3', name: 'Ricardo Fraga de Souza', email: 'ricardo.fraga@hotmail.com' },
                  ].map((user) => (
                    <div 
                      key={user.id}
                      onClick={() => setSelectedUser(user.name)}
                      className={`p-3 cursor-pointer transition-colors flex items-center justify-between hover:bg-slate-50 ${selectedUser === user.name ? 'bg-blue-50/50' : ''}`}
                    >
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-slate-900">{user.name}</p>
                        <p className="text-[10px] text-muted-foreground italic">{user.email} | - | -</p>
                      </div>
                      {user.id === 'u3' && <ChevronDown className="h-4 w-4 text-slate-400" />}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </CardContent>
        </Card>

        {/* 3. Detalhes do Empréstimo */}
        <Card className="shadow-sm border-slate-200">
          <CardHeader className="py-4 bg-slate-50/50 border-b">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-200 text-[10px]">3</span>
              Detalhes do Empréstimo
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="previsao" className="text-xs font-bold text-slate-700">Previsão de Devolução</Label>
              <Input 
                id="previsao" 
                type="date" 
                placeholder="dd/mm/aaaa" 
                className="h-10 border-slate-200 text-sm max-w-[300px]" 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="obs" className="text-xs font-bold text-slate-700">Observações</Label>
              <Textarea 
                id="obs" 
                placeholder="Notas adicionais sobre o empréstimo..." 
                className="min-h-[100px] border-slate-200 text-sm resize-none" 
              />
            </div>
          </CardContent>
        </Card>

        {/* 4. Confirmar Empréstimo */}
        <Card className="shadow-sm border-emerald-100 bg-emerald-50/10">
          <CardHeader className="py-4 bg-emerald-50/40 border-b border-emerald-100">
            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-emerald-900">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-[10px]">4</span>
              Confirmar Empréstimo
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 gap-y-6 gap-x-12 mb-8">
              <div className="space-y-1">
                <Label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Equipamento</Label>
                <p className="text-xs font-bold text-slate-900">{selectedEquipment || "Não selecionado"}</p>
              </div>
              <div className="space-y-1">
                <Label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Usuário</Label>
                <p className="text-xs font-bold text-slate-900">{selectedUser || "Não selecionado"}</p>
              </div>
              <div className="space-y-1">
                <Label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Responsável</Label>
                <p className="text-xs font-bold text-slate-900">Célio Faria</p>
              </div>
              <div className="space-y-1">
                <Label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Previsão Devolução</Label>
                <p className="text-xs font-bold text-slate-900">Não definido</p>
              </div>
            </div>
            <Button 
              onClick={handleConfirm}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 text-xs font-bold gap-2"
            >
              <Handshake className="h-4 w-4" /> Confirmar Empréstimo
            </Button>
          </CardContent>
        </Card>
      </div>
    </div >
    </AuthenticatedLayout>
  );
}
