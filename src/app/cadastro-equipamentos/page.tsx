"use client";

import { useState, useEffect } from "react";
import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Scan, 
  ArrowLeft, 
  Search, 
  Plus, 
  UploadCloud,
  HardDrive,
  Loader2,
  Trash2,
  Settings2,
  PlusCircle
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter,
  DialogTrigger
} from "@/components/ui/dialog";

interface DynamicSpec {
  id: string;
  label: string;
  value: string;
}

export default function CadastroEquipamentosPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isTestMode, setIsTestMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Categorias Dinâmicas
  const [categories, setCategories] = useState([
    { id: "laptop", label: "Laptop/Notebook" },
    { id: "desktop", label: "Desktop" },
    { id: "monitor", label: "Monitor" },
    { id: "smartphone", label: "Smartphone" },
  ]);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);

  // Especificações Dinâmicas
  const [specs, setSpecs] = useState<DynamicSpec[]>([
    { id: "1", label: "Processador", value: "" },
    { id: "2", label: "Memória RAM", value: "" },
    { id: "3", label: "Armazenamento", value: "" },
  ]);
  const [newSpecLabel, setNewCategoryLabel] = useState("");
  const [isSpecDialogOpen, setIsSpecDialogOpen] = useState(false);

  useEffect(() => {
    setIsTestMode(sessionStorage.getItem("isTestMode") === "true");
  }, []);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast({ 
        title: isTestMode ? "Simulação Concluída" : "Equipamento cadastrado", 
        description: isTestMode ? "Em modo de teste, a gravação foi simulada." : "O ativo foi registrado com sucesso." 
      });
      router.push("/equipamentos");
    }, 1500);
  };

  const addCategory = () => {
    if (!newCategoryName.trim()) return;
    const id = newCategoryName.toLowerCase().replace(/\s+/g, '-');
    setCategories([...categories, { id, label: newCategoryName }]);
    setNewCategoryName("");
    setIsCategoryDialogOpen(false);
    toast({ title: "Categoria Adicionada", description: `A categoria "${newCategoryName}" já pode ser utilizada.` });
  };

  const addSpec = () => {
    if (!newSpecLabel.trim()) return;
    setSpecs([...specs, { id: Date.now().toString(), label: newSpecLabel, value: "" }]);
    setNewCategoryLabel("");
    setIsSpecDialogOpen(false);
    toast({ title: "Campo Adicionado", description: `Especificação "${newSpecLabel}" adicionada ao formulário.` });
  };

  const updateSpecValue = (id: string, value: string) => {
    setSpecs(specs.map(s => s.id === id ? { ...s, value } : s));
  };

  const removeSpec = (id: string) => {
    setSpecs(specs.filter(s => s.id !== id));
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto pb-10">
        {/* Header Responsivo */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight">Cadastro de Equipamentos</h1>
            <p className="text-sm text-muted-foreground">Adicione novos equipamentos e configure especificações dinâmicas.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="bg-blue-600 hover:bg-blue-700 text-white gap-2 border-none">
              <Scan className="h-4 w-4" /> Escanear Etiqueta
            </Button>
            <Button variant="ghost" onClick={() => router.back()} className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Voltar
            </Button>
          </div>
        </div>

        <div className="grid gap-6">
          {/* Informações Básicas */}
          <Card className="overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b">
              <CardTitle className="text-lg flex items-center gap-2">
                <Settings2 className="h-5 w-5 text-primary" />
                Informações Gerais
              </CardTitle>
              <CardDescription>Defina a categoria e os dados de identificação do ativo.</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="patrimony">Número de Patrimônio *</Label>
                  <Input id="patrimony" placeholder="Ex: EQ-2024-001" className="bg-white" required />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="category">Categoria *</Label>
                    <Dialog open={isCategoryDialogOpen} onOpenChange={setIsCategoryDialogOpen}>
                      <DialogTrigger asChild>
                        <button className="text-[10px] text-primary hover:underline flex items-center gap-1 font-bold uppercase tracking-wider">
                          <PlusCircle className="h-3 w-3" /> Nova Categoria
                        </button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Criar Nova Categoria</DialogTitle>
                          <DialogDescription>Digite o nome da categoria que deseja adicionar ao sistema.</DialogDescription>
                        </DialogHeader>
                        <div className="py-4">
                          <Input 
                            placeholder="Ex: Projetor, Switch, Nobreak..." 
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                          />
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setIsCategoryDialogOpen(false)}>Cancelar</Button>
                          <Button onClick={addCategory}>Adicionar Categoria</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                  <Select required>
                    <SelectTrigger id="category" className="bg-white">
                      <SelectValue placeholder="Selecione uma categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>{cat.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="brand">Marca</Label>
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input id="brand" className="pl-8 bg-white" placeholder="Dell, Apple, HP..." />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="model">Modelo</Label>
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input id="model" className="pl-8 bg-white" placeholder="Latitude 5420, MacBook Air..." />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Especificações Técnicas Dinâmicas */}
          <Card className="overflow-hidden border-blue-100">
            <CardHeader className="bg-blue-50/30 border-b border-blue-100 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg flex items-center gap-2">
                  <HardDrive className="h-5 w-5 text-blue-600" />
                  Especificações Técnicas
                </CardTitle>
                <CardDescription>Adicione campos dinâmicos conforme o tipo de hardware.</CardDescription>
              </div>
              <Dialog open={isSpecDialogOpen} onOpenChange={setIsSpecDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="h-8 gap-2 border-blue-200 text-blue-700 hover:bg-blue-50">
                    <Plus className="h-3 w-3" /> Adicionar Campo
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Novo Campo Técnico</DialogTitle>
                    <DialogDescription>Qual o nome da especificação que deseja incluir? (Ex: "GPU", "Tela")</DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <Input 
                      placeholder="Nome do campo (Ex: Sistema Operacional)" 
                      value={newSpecLabel}
                      onChange={(e) => setNewCategoryLabel(e.target.value)}
                    />
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsSpecDialogOpen(false)}>Cancelar</Button>
                    <Button onClick={addSpec} className="bg-blue-600">Criar Campo</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {specs.length > 0 ? (
                  specs.map((spec) => (
                    <div key={spec.id} className="space-y-2 group relative">
                      <div className="flex items-center justify-between">
                        <Label className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">{spec.label}</Label>
                        <button 
                          onClick={() => removeSpec(spec.id)}
                          className="text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-600"
                          title="Remover campo"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                      <Input 
                        value={spec.value} 
                        onChange={(e) => updateSpecValue(spec.id, e.target.value)}
                        placeholder={`Digite o valor para ${spec.label}`}
                        className="bg-white border-slate-200 focus:ring-blue-500"
                      />
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-10 text-center border-2 border-dashed rounded-lg bg-muted/10">
                    <p className="text-sm text-muted-foreground italic">Nenhum campo de especificação adicionado.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Upload de Nota Fiscal */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Documentação</CardTitle>
              <CardDescription>Anexe a nota fiscal ou termos de garantia em PDF.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-3 bg-muted/20 hover:bg-muted/40 transition-all cursor-pointer border-slate-200">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <UploadCloud className="h-6 w-6 text-primary" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold">Clique para selecionar arquivos</p>
                  <p className="text-xs text-muted-foreground">PDF, JPG ou PNG (Máx 10MB)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ações Finais */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 py-4">
            <Button variant="outline" className="w-full sm:w-auto" onClick={() => router.back()} disabled={isSaving}>
              Cancelar
            </Button>
            <Button onClick={handleSave} className="w-full sm:w-auto bg-primary px-10 shadow-lg" disabled={isSaving}>
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Registrando...
                </>
              ) : (
                "Salvar Ativo"
              )}
            </Button>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
