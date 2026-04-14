
"use client";

import { useState } from "react";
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
import { Card, CardContent } from "@/components/ui/card";
import { 
  Plus, 
  Search, 
  Handshake, 
  FileText,
  User,
  Laptop,
  Scan,
  Mail,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { MOCK_LOANS } from "@/services/mock-data";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export default function EmprestimosPage() {
  const { toast } = useToast();
  const [isTermoOpen, setIsTermoOpen] = useState(false);
  const [isDevolverOpen, setIsDevolverOpen] = useState(false);
  const [sendToPrivateEmail, setSendToPrivateEmail] = useState(false);
  const [privateEmail, setPrivateEmail] = useState("");
  const [selectedLoan, setSelectedLoan] = useState<any>(null);

  const handleOpenTermo = (loan: any) => {
    setSelectedLoan(loan);
    setIsTermoOpen(true);
  };

  const handleOpenDevolver = (loan: any) => {
    setSelectedLoan(loan);
    setIsDevolverOpen(true);
  };

  const confirmDevolucao = () => {
    toast({
      title: "Devolução registrada",
      description: `Equipamento devolvido com sucesso. ${sendToPrivateEmail ? `Termo enviado para ${privateEmail}` : ""}`,
    });
    setIsDevolverOpen(false);
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        {/* Header Figura 1 */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Empréstimos</h1>
            <p className="text-sm text-muted-foreground">Controle de empréstimos de equipamentos</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 border-primary text-primary hover:bg-primary/5">
              <Scan className="h-4 w-4" /> Escanear Patrimônio
            </Button>
            <Button className="gap-2 bg-blue-600 hover:bg-blue-700" asChild>
              <Link href="/novo-emprestimo">
                <Plus className="h-4 w-4" /> Novo Empréstimo
              </Link>
            </Button>
          </div>
        </div>

        {/* Indicadores Figura 1 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-blue-500 shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total</p>
              <h3 className="text-2xl font-bold mt-1">1</h3>
              <p className="text-[10px] text-muted-foreground mt-1">Todos os empréstimos</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-green-500 shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs font-semibold text-green-600 uppercase tracking-wider">Ativos</p>
              <h3 className="text-2xl font-bold text-green-600 mt-1">1</h3>
              <button className="text-[10px] text-blue-500 hover:underline mt-1">Clique para filtrar</button>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-slate-400 shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Devolvidos</p>
              <h3 className="text-2xl font-bold mt-1">0</h3>
              <button className="text-[10px] text-blue-500 hover:underline mt-1">Clique para filtrar</button>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-red-500 shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs font-semibold text-red-600 uppercase tracking-wider">Atrasados</p>
              <h3 className="text-2xl font-bold text-red-600 mt-1">0</h3>
              <button className="text-[10px] text-blue-500 hover:underline mt-1">Clique para filtrar</button>
            </CardContent>
          </Card>
        </div>

        {/* Busca e Filtros Figura 1 */}
        <div className="bg-white border rounded-lg p-3 shadow-sm flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Buscar por patrimônio, usuário, marca..." 
              className="pl-10 h-10 border-slate-200"
            />
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-xs text-slate-500">Filtrar:</Label>
            <select className="h-10 border rounded-md px-3 text-sm border-slate-200 bg-white">
              <option>Todos</option>
              <option>Ativos</option>
              <option>Atrasados</option>
            </select>
          </div>
        </div>

        {/* Listagem Figura 2 */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-slate-700">
            <Handshake className="h-5 w-5" />
            <h2 className="text-sm font-semibold">Empréstimos Ativos</h2>
            <span className="text-xs text-muted-foreground ml-auto">1 empréstimo(s) encontrado(s)</span>
          </div>
          
          <div className="border rounded-xl bg-card overflow-hidden shadow-sm">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="font-bold text-slate-700">Responsável</TableHead>
                  <TableHead className="font-bold text-slate-700">Item</TableHead>
                  <TableHead className="font-bold text-slate-700">Data Saída</TableHead>
                  <TableHead className="font-bold text-slate-700">Previsão Devolução</TableHead>
                  <TableHead className="font-bold text-slate-700">Status</TableHead>
                  <TableHead className="text-right font-bold text-slate-700">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_LOANS.map((loan) => (
                  <TableRow key={loan.id} className="hover:bg-slate-50/50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
                          <User className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900">João Silva</span>
                          <span className="text-[10px] text-muted-foreground">Matrícula: M1234</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <Laptop className="h-3 w-3 text-slate-400" />
                          <span className="text-xs font-medium">PAT0001 (Dell Latitude 5420)</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          <Badge variant="outline" className="text-[9px] py-0 h-4 bg-slate-50">Mouse LogiTech</Badge>
                          <Badge variant="outline" className="text-[9px] py-0 h-4 bg-slate-50">Mochila Dell</Badge>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs font-medium">{loan.loanDate}</TableCell>
                    <TableCell className="text-xs font-medium text-blue-600">{loan.expectedReturnDate}</TableCell>
                    <TableCell>
                      <Badge className="bg-blue-600 hover:bg-blue-600 text-[10px] px-2 h-5">Ativo</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-8 gap-2 border-slate-200"
                          onClick={() => handleOpenTermo(loan)}
                        >
                          <FileText className="h-3 w-3 text-blue-600" /> Termo
                        </Button>
                        <Button 
                          variant="secondary" 
                          size="sm" 
                          className="h-8 bg-slate-900 text-white hover:bg-slate-800"
                          onClick={() => handleOpenDevolver(loan)}
                        >
                          Devolver
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Dialog Termo de Responsabilidade (LGPD) */}
        <Dialog open={isTermoOpen} onOpenChange={setIsTermoOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                Termo de Responsabilidade e Ciência - Ativos de TI
              </DialogTitle>
              <DialogDescription>
                Documento gerado em conformidade com a LGPD (Lei 13.709/2018)
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 text-sm text-slate-700 bg-slate-50 p-6 rounded-lg border leading-relaxed">
              <p className="font-bold text-center underline mb-4">COMPROMISSO DE GUARDA E USO DE EQUIPAMENTOS</p>
              
              <p>Eu, <strong>João Silva</strong>, portador da matrícula <strong>M1234</strong>, declaro ter recebido da empresa Nexus em perfeitas condições de uso e conservação o(s) seguinte(s) ativo(s):</p>
              
              <div className="bg-white p-3 border rounded shadow-sm space-y-2">
                <p><strong>Equipamento Principal:</strong> Dell Latitude 5420 (Patrimônio: PAT0001)</p>
                <p><strong>Periféricos:</strong> Mouse LogiTech M185, Mochila de Transporte Dell.</p>
                <p><strong>Condição:</strong> Novo/Excelente estado, sem avarias visíveis.</p>
              </div>

              <h4 className="font-bold mt-4 uppercase text-xs">Cláusulas de Responsabilidade:</h4>
              <ul className="list-disc pl-5 space-y-2 text-xs">
                <li><strong>Uso Profissional:</strong> O equipamento destina-se exclusivamente ao uso em atividades laborais.</li>
                <li><strong>Zelo e Guarda:</strong> Comprometo-me a zelar pela integridade física dos ativos, protegendo-os contra quedas, líquidos, calor excessivo ou roubo.</li>
                <li><strong>Segurança da Informação:</strong> Declaro estar ciente das políticas de segurança da empresa, não sendo permitida a instalação de softwares não autorizados ou o compartilhamento de senhas.</li>
                <li><strong>LGPD:</strong> Os dados armazenados neste dispositivo devem ser tratados conforme as diretrizes de privacidade da empresa, sendo vedado o armazenamento de dados pessoais sensíveis sem base legal.</li>
                <li><strong>Devolução:</strong> Em caso de desligamento ou solicitação do gestor, o equipamento deve ser devolvido imediatamente no mesmo estado de conservação recebido.</li>
              </ul>

              <div className="mt-8 pt-8 border-t flex flex-col items-center gap-2">
                <div className="w-64 border-b border-slate-900 mb-2"></div>
                <p className="text-xs font-bold uppercase">João Silva</p>
                <p className="text-[10px] text-muted-foreground italic">Assinado digitalmente em 01/10/2023 09:00:15 - IP: 192.168.1.45</p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsTermoOpen(false)}>Fechar Visualização</Button>
              <Button className="gap-2 bg-blue-600">
                <Mail className="h-4 w-4" /> Enviar por E-mail
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Dialog Devolução */}
        <Dialog open={isDevolverOpen} onOpenChange={setIsDevolverOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <RotateCcw className="h-5 w-5 text-slate-900" />
                Registrar Devolução de Ativo
              </DialogTitle>
              <DialogDescription>
                Confirme o recebimento dos equipamentos e gere o termo de quitação.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 space-y-1">
                <p className="text-xs font-bold text-blue-900">Item a ser devolvido:</p>
                <p className="text-sm font-medium">PAT0001 - Dell Latitude 5420 (+ Mouse e Mochila)</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="condition" 
                    defaultChecked 
                  />
                  <Label htmlFor="condition" className="text-xs cursor-pointer">
                    Confirmo que os itens foram devolvidos em bom estado.
                  </Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="email-toggle" 
                    checked={sendToPrivateEmail}
                    onCheckedChange={(checked) => setSendToPrivateEmail(checked as boolean)}
                  />
                  <Label htmlFor="email-toggle" className="text-xs cursor-pointer">
                    Enviar cópia do termo para e-mail particular do usuário?
                  </Label>
                </div>

                {sendToPrivateEmail && (
                  <div className="animate-in fade-in slide-in-from-top-2">
                    <Label className="text-[10px] font-bold uppercase text-slate-500">E-mail Particular</Label>
                    <Input 
                      placeholder="exemplo@gmail.com" 
                      className="h-9 mt-1"
                      value={privateEmail}
                      onChange={(e) => setPrivateEmail(e.target.value)}
                    />
                  </div>
                )}
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDevolverOpen(false)}>Cancelar</Button>
              <Button 
                className="bg-slate-900 hover:bg-slate-800 gap-2"
                onClick={confirmDevolucao}
              >
                Confirmar Devolução <ArrowRight className="h-4 w-4" />
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AuthenticatedLayout>
  );
}
