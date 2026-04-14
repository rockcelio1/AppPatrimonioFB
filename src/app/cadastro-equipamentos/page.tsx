
"use client";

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
  HardDrive
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function CadastroEquipamentosPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleSave = () => {
    toast({ 
      title: "Equipamento cadastrado", 
      description: "O novo ativo foi registrado com sucesso." 
    });
    router.push("/equipamentos");
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Cadastro de Equipamentos</h1>
            <p className="text-sm text-muted-foreground">Adicione novos equipamentos ao patrimônio</p>
          </div>
          <div className="flex gap-2">
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Scan className="h-4 w-4" /> Escanear QR/Barras
            </Button>
            <Button variant="outline" onClick={() => router.back()} className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Voltar
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {/* Informações Básicas */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informações Básicas</CardTitle>
              <CardDescription>Dados essenciais do equipamento. Campos com * são obrigatórios.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="patrimony">Número de Patrimônio *</Label>
                <Input id="patrimony" placeholder="EQ 2024-001" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Categoria *</Label>
                <Select required>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Laptop/Notebook" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="laptop">Laptop/Notebook</SelectItem>
                    <SelectItem value="desktop">Desktop</SelectItem>
                    <SelectItem value="monitor">Monitor</SelectItem>
                    <SelectItem value="smartphone">Smartphone</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="brand">Marca</Label>
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input id="brand" className="pl-8" placeholder="Dell, HP, Lenovo..." />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="model">Modelo</Label>
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input id="model" className="pl-8" placeholder="Inspiron 15, EliteDesk 800..." />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Informáticas Técnicas */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informáticas Técnicas</CardTitle>
              <CardDescription>carregamentos do equipamento</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="serial">Número de série</Label>
                  <Input id="serial" placeholder="Número de série" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tag">Etiqueta de serviço</Label>
                  <Input id="tag" placeholder="Tag de serviço" />
                </div>
              </div>
              
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="cpu">Processador</Label>
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input id="cpu" className="pl-8" placeholder="Intel i7, Ryzen 5..." />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ram">Memória RAM</Label>
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input id="ram" className="pl-8" placeholder="16 GB, 32 GB..." />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="storage" className="flex items-center gap-1">
                    <HardDrive className="h-3 w-3" />
                  </Label>
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input id="storage" className="pl-8" placeholder="512 GB, 1 TB..." />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="storageType">Tipo de</Label>
                  <Select defaultValue="ssd">
                    <SelectTrigger id="storageType">
                      <SelectValue placeholder="SSD" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ssd">SSD</SelectItem>
                      <SelectItem value="hdd">HDD</SelectItem>
                      <SelectItem value="nvme">NVMe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="os">Sistema Operacional</Label>
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input id="os" className="pl-8" placeholder="Windows 11, Ubuntu..." />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hostname">Nome do host</Label>
                  <Input id="hostname" placeholder="PC-VENDAS-001" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="mac">Endereço MAC</Label>
                <Input id="mac" placeholder="AA:BB:CC:DD:EE:FF" />
              </div>
            </CardContent>
          </Card>

          {/* Periféricos */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Plus className="h-5 w-5" /> Periféricos
              </CardTitle>
              <CardDescription>
                Adicione periféricos que acompanham este equipamento (Mouse, Teclado, Monitor, Suportes, etc.)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full border-dashed py-6 gap-2">
                <Plus className="h-4 w-4" /> Periférico
              </Button>
            </CardContent>
          </Card>

          {/* Garantia e Compra */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Garantia e Compra</CardTitle>
              <CardDescription>Informações de aquisição e garantia</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="purchaseDate">Data de Aquisiçao</Label>
                  <Input id="purchaseDate" type="date" placeholder="dd/mm/aaaa" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Valor de Compra (R$)</Label>
                  <Input id="price" placeholder="0,00" />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="warrantyStart">Início da Garantia</Label>
                  <Input id="warrantyStart" type="date" placeholder="dd/mm/aaaa" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="warrantyEnd">Fim da Garantia</Label>
                  <Input id="warrantyEnd" type="date" placeholder="dd/mm/aaaa" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="warrantyTime">da Garantia</Label>
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input id="warrantyTime" className="pl-8" placeholder="Dell, HP..." />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="snooker">Não se trata de um problema de snooker.</Label>
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input id="snooker" className="pl-8" placeholder="Nome do fornecedor" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact">Contato do</Label>
                  <Input id="contact" placeholder="Telefone ou e-mail" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Nota Fiscal */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Nota Fiscal</CardTitle>
              <CardDescription>Upload do documento comprovatório de aquisição (PDF)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center gap-4 bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer">
                <UploadCloud className="h-10 w-10 text-muted-foreground" />
                <div className="text-center">
                  <p className="text-sm font-semibold text-primary">Clique para selecionar um arquivo PDF</p>
                  <p className="text-xs text-muted-foreground">Máximo 10MB</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Action */}
          <div className="flex justify-end gap-4 py-4">
            <Button variant="outline" onClick={() => router.back()}>Cancelar</Button>
            <Button onClick={handleSave} className="bg-primary px-8">Salvar Ativo</Button>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
