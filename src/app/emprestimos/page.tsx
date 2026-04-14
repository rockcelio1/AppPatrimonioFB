
"use client";

import { useState, useRef, useEffect, useMemo } from "react";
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
  RotateCcw,
  Pencil,
  Eraser,
  Check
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
import { cn } from "@/lib/utils";

// Componente de Assinatura Digital Simples
function SignaturePad({ onSave, onClear }: { onSave: (dataUrl: string) => void, onClear: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const getPos = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    const startDrawing = (e: MouseEvent | TouchEvent) => {
      setIsDrawing(true);
      const { x, y } = getPos(e);
      ctx.beginPath();
      ctx.moveTo(x, y);
      setHasSignature(true);
    };

    const draw = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing) return;
      e.preventDefault();
      const { x, y } = getPos(e);
      ctx.lineTo(x, y);
      ctx.stroke();
    };

    const stopDrawing = () => {
      setIsDrawing(false);
      onSave(canvas.toDataURL());
    };

    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('touchstart', startDrawing, { passive: false });
    canvas.addEventListener('touchmove', draw, { passive: false });
    canvas.addEventListener('touchend', stopDrawing);

    return () => {
      canvas.removeEventListener('mousedown', startDrawing);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDrawing);
      canvas.removeEventListener('touchstart', startDrawing);
      canvas.removeEventListener('touchmove', draw);
      canvas.removeEventListener('touchend', stopDrawing);
    };
  }, [isDrawing, onSave]);

  const clear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
    onClear();
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-[10px] font-bold uppercase text-slate-500">Assinatura Digital (Toque na tela)</Label>
        <Button variant="ghost" size="sm" onClick={clear} className="h-6 text-[10px] gap-1">
          <Eraser className="h-3 w-3" /> Limpar
        </Button>
      </div>
      <div className="border-2 border-dashed border-slate-200 rounded-lg bg-white overflow-hidden touch-none">
        <canvas 
          ref={canvasRef} 
          width={400} 
          height={150} 
          className="w-full h-[150px] cursor-crosshair"
        />
      </div>
      {!hasSignature && <p className="text-[9px] text-center text-muted-foreground italic">Assine dentro da área pontilhada</p>}
    </div>
  );
}

export default function EmprestimosPage() {
  const { toast } = useToast();
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState("");
  
  const [isTermoOpen, setIsTermoOpen] = useState(false);
  const [isDevolverOpen, setIsDevolverOpen] = useState(false);
  const [sendToPrivateEmail, setSendToPrivateEmail] = useState(false);
  const [privateEmail, setPrivateEmail] = useState("");
  const [selectedLoan, setSelectedLoan] = useState<any>(null);
  
  const [signatureTermo, setSignatureTermo] = useState<string | null>(null);
  const [signatureDevolucao, setSignatureDevolucao] = useState<string | null>(null);
  const [isSigned, setIsSigned] = useState(false);

  // Filtragem dos dados baseada no estado de filtro e busca
  const filteredLoans = useMemo(() => {
    return MOCK_LOANS.filter(loan => {
      const matchesFilter = filter === 'all' || loan.status === filter;
      const matchesSearch = searchTerm === "" || 
        loan.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        // Nota: No mock real, precisaríamos buscar pelo nome do usuário associado ao ID
        "João Silva".toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchTerm]);

  // Contadores para os cartões
  const counts = useMemo(() => ({
    total: MOCK_LOANS.length,
    active: MOCK_LOANS.filter(l => l.status === 'active').length,
    returned: MOCK_LOANS.filter(l => l.status === 'returned').length,
    late: MOCK_LOANS.filter(l => l.status === 'late').length,
  }), []);

  const handleOpenTermo = (loan: any) => {
    setSelectedLoan(loan);
    setSignatureTermo(null);
    setIsSigned(false);
    setIsTermoOpen(true);
  };

  const handleOpenDevolver = (loan: any) => {
    setSelectedLoan(loan);
    setSignatureDevolucao(null);
    setIsDevolverOpen(true);
  };

  const confirmSignature = () => {
    if (!signatureTermo) {
      toast({ variant: "destructive", title: "Assinatura ausente", description: "Por favor, colha a assinatura do usuário." });
      return;
    }
    setIsSigned(true);
    toast({ title: "Termo Assinado", description: "A assinatura digital foi vinculada ao documento com sucesso." });
  };

  const confirmDevolucao = () => {
    if (!signatureDevolucao) {
      toast({ variant: "destructive", title: "Assinatura ausente", description: "A assinatura de quitação é obrigatória." });
      return;
    }
    toast({
      title: "Devolução registrada",
      description: `Equipamento devolvido com sucesso e termo de quitação assinado. ${sendToPrivateEmail ? `Enviado para ${privateEmail}` : ""}`,
    });
    setIsDevolverOpen(false);
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        {/* Header */}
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

        {/* Indicadores Clicáveis Conforme Figura Solicitada */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card 
            className={cn(
              "border-l-4 border-l-blue-500 shadow-sm cursor-pointer transition-all hover:scale-[1.02]",
              filter === 'all' ? "bg-blue-50/30 ring-1 ring-blue-500/20" : ""
            )}
            onClick={() => setFilter('all')}
          >
            <CardContent className="p-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">TOTAL</p>
              <h3 className="text-2xl font-bold mt-1">{counts.total}</h3>
              <p className="text-[10px] text-muted-foreground mt-1">Todos os empréstimos</p>
            </CardContent>
          </Card>
          
          <Card 
            className={cn(
              "border-l-4 border-l-green-500 shadow-sm cursor-pointer transition-all hover:scale-[1.02]",
              filter === 'active' ? "bg-green-50/30 ring-1 ring-green-500/20" : ""
            )}
            onClick={() => setFilter('active')}
          >
            <CardContent className="p-4">
              <p className="text-xs font-semibold text-green-600 uppercase tracking-wider">ATIVOS</p>
              <h3 className="text-2xl font-bold text-green-600 mt-1">{counts.active}</h3>
              <button className="text-[10px] text-blue-500 hover:underline mt-1">Clique para filtrar</button>
            </CardContent>
          </Card>

          <Card 
            className={cn(
              "border-l-4 border-l-slate-400 shadow-sm cursor-pointer transition-all hover:scale-[1.02]",
              filter === 'returned' ? "bg-slate-50 ring-1 ring-slate-400/20" : ""
            )}
            onClick={() => setFilter('returned')}
          >
            <CardContent className="p-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">DEVOLVIDOS</p>
              <h3 className="text-2xl font-bold mt-1">{counts.returned}</h3>
              <button className="text-[10px] text-blue-500 hover:underline mt-1">Clique para filtrar</button>
            </CardContent>
          </Card>

          <Card 
            className={cn(
              "border-l-4 border-l-red-500 shadow-sm cursor-pointer transition-all hover:scale-[1.02]",
              filter === 'late' ? "bg-red-50/30 ring-1 ring-red-500/20" : ""
            )}
            onClick={() => setFilter('late')}
          >
            <CardContent className="p-4">
              <p className="text-xs font-semibold text-red-600 uppercase tracking-wider">ATRASADOS</p>
              <h3 className="text-2xl font-bold text-red-600 mt-1">{counts.late}</h3>
              <button className="text-[10px] text-blue-500 hover:underline mt-1">Clique para filtrar</button>
            </CardContent>
          </Card>
        </div>

        {/* Busca e Filtros */}
        <div className="bg-white border rounded-lg p-3 shadow-sm flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Buscar por patrimônio, usuário, marca..." 
              className="pl-10 h-10 border-slate-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-xs text-slate-500">Filtrar por Status:</Label>
            <select 
              className="h-10 border rounded-md px-3 text-sm border-slate-200 bg-white"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">Todos</option>
              <option value="active">Ativos</option>
              <option value="returned">Devolvidos</option>
              <option value="late">Atrasados</option>
            </select>
          </div>
        </div>

        {/* Listagem Mesclada */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-slate-700">
            <Handshake className="h-5 w-5" />
            <h2 className="text-sm font-semibold">
              {filter === 'all' ? "Todos os Empréstimos" : `Empréstimos ${filter.charAt(0).toUpperCase() + filter.slice(1)}`}
            </h2>
            <span className="text-xs text-muted-foreground ml-auto">
              {filteredLoans.length} empréstimo(s) encontrado(s)
            </span>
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
                {filteredLoans.length > 0 ? (
                  filteredLoans.map((loan) => (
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
                        <Badge className={cn(
                          "text-[10px] px-2 h-5",
                          loan.status === 'active' ? "bg-blue-600 hover:bg-blue-600" :
                          loan.status === 'returned' ? "bg-slate-500 hover:bg-slate-500" :
                          "bg-red-600 hover:bg-red-600"
                        )}>
                          {loan.status === 'active' ? "Ativo" : loan.status === 'returned' ? "Devolvido" : "Atrasado"}
                        </Badge>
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
                          {loan.status !== 'returned' && (
                            <Button 
                              variant="secondary" 
                              size="sm" 
                              className="h-8 bg-slate-900 text-white hover:bg-slate-800"
                              onClick={() => handleOpenDevolver(loan)}
                            >
                              Devolver
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-10 text-muted-foreground italic text-xs">
                      Nenhum empréstimo encontrado para o filtro selecionado.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Dialog Termo de Responsabilidade */}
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
                <li><strong>Segurança da Informação:</strong> Declaro estar ciente das políticas de segurança da empresa.</li>
                <li><strong>LGPD:</strong> Os dados armazenados neste dispositivo devem ser tratados conforme as diretrizes de privacidade.</li>
              </ul>

              <div className="mt-6 pt-4 border-t-2 border-slate-200">
                {isSigned && signatureTermo ? (
                  <div className="flex flex-col items-center animate-in fade-in zoom-in-95">
                    <img src={signatureTermo} alt="Assinatura" className="h-20 border-b border-slate-900" />
                    <p className="text-[10px] font-bold mt-1">ASSINADO DIGITALMENTE</p>
                    <p className="text-[9px] text-muted-foreground italic">Em {new Date().toLocaleString('pt-BR')}</p>
                  </div>
                ) : (
                  <SignaturePad 
                    onSave={(data) => setSignatureTermo(data)} 
                    onClear={() => setSignatureTermo(null)} 
                  />
                )}
              </div>
            </div>
            <DialogFooter className="flex flex-col sm:flex-row gap-2">
              <Button variant="outline" onClick={() => setIsTermoOpen(false)}>Fechar</Button>
              {!isSigned ? (
                <Button className="bg-blue-600 gap-2" onClick={confirmSignature}>
                  <Pencil className="h-4 w-4" /> Assinar Termo
                </Button>
              ) : (
                <Button className="bg-emerald-600 gap-2">
                  <Mail className="h-4 w-4" /> Enviar Cópia Assinada
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Dialog Devolução */}
        <Dialog open={isDevolverOpen} onOpenChange={setIsDevolverOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <RotateCcw className="h-5 w-5 text-slate-900" />
                Registrar Devolução de Ativo
              </DialogTitle>
              <DialogDescription>
                Confirme o recebimento e colha a assinatura de quitação.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 space-y-1">
                <p className="text-xs font-bold text-blue-900">Item a ser devolvido:</p>
                <p className="text-sm font-medium">PAT0001 - Dell Latitude 5420 (+ Mouse e Mochila)</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="condition" defaultChecked />
                  <Label htmlFor="condition" className="text-xs cursor-pointer font-medium">
                    Itens conferidos e em bom estado.
                  </Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="email-toggle" 
                    checked={sendToPrivateEmail}
                    onCheckedChange={(checked) => setSendToPrivateEmail(checked as boolean)}
                  />
                  <Label htmlFor="email-toggle" className="text-xs cursor-pointer">
                    Enviar termo de quitação para e-mail particular?
                  </Label>
                </div>

                {sendToPrivateEmail && (
                  <div className="animate-in fade-in slide-in-from-top-1">
                    <Input 
                      placeholder="exemplo@gmail.com" 
                      className="h-9"
                      value={privateEmail}
                      onChange={(e) => setPrivateEmail(e.target.value)}
                    />
                  </div>
                )}

                <div className="pt-2">
                  <SignaturePad 
                    onSave={(data) => setSignatureDevolucao(data)} 
                    onClear={() => setSignatureDevolucao(null)} 
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDevolverOpen(false)}>Cancelar</Button>
              <Button 
                className="bg-slate-900 hover:bg-slate-800 gap-2"
                onClick={confirmDevolucao}
              >
                Confirmar Devolução <Check className="h-4 w-4" />
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AuthenticatedLayout>
  );
}
