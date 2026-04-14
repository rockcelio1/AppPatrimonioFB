
"use client";

import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { 
  Save, 
  X, 
  Scan, 
  Info, 
  Monitor, 
  Cpu, 
  HardDrive, 
  Box,
  Truck,
  FileText
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function CadastroEquipamentosPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleSave = () => {
    toast({ title: "Equipamento cadastrado", description: "O novo ativo foi registrado com sucesso." });
    router.push("/equipamentos");
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Novo Equipamento</h1>
            <p className="text-muted-foreground">Preencha os dados técnicos e patrimoniais do novo ativo.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.back()} className="gap-2">
              <X className="h-4 w-4" /> Cancelar
            </Button>
            <Button onClick={handleSave} className="gap-2">
              <Save className="h-4 w-4" /> Salvar Ativo
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center gap-2">
                <Box className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle>Identificação Patrimonial</CardTitle>
                  <CardDescription>Campos obrigatórios de controle interno.</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="patrimony">Número de Patrimônio *</Label>
                  <Input id="patrimony" placeholder="Ex: PAT-00123" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Categoria *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="laptop">Laptop</SelectItem>
                      <SelectItem value="desktop">Desktop</SelectItem>
                      <SelectItem value="monitor">Monitor</SelectItem>
                      <SelectItem value="smartphone">Smartphone</SelectItem>
                      <SelectItem value="printer">Impressora</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serial">Número de Série (Serial)</Label>
                  <Input id="serial" placeholder="Ex: 5JK8L22" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tag">Service Tag / Modelo Detalhado</Label>
                  <Input id="tag" placeholder="Ex: Dell Latitude 5420" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center gap-2">
                <Cpu className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle>Especificações Técnicas</CardTitle>
                  <CardDescription>Dados de hardware e software.</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label>Processador (CPU)</Label>
                  <Input placeholder="i5 11th Gen" />
                </div>
                <div className="space-y-2">
                  <Label>Memória RAM</Label>
                  <Input placeholder="16GB DDR4" />
                </div>
                <div className="space-y-2">
                  <Label>Armazenamento</Label>
                  <Input placeholder="512GB SSD" />
                </div>
                <div className="space-y-2">
                  <Label>Sist. Operacional</Label>
                  <Input placeholder="Windows 11 Pro" />
                </div>
                <div className="space-y-2">
                  <Label>Hostname</Label>
                  <Input placeholder="BR-SP-LPT01" />
                </div>
                <div className="space-y-2">
                  <Label>Endereço MAC</Label>
                  <Input placeholder="00:1A:2B:3C:4D:5E" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center gap-2">
                <Truck className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle>Aquisição e Fornecedor</CardTitle>
                  <CardDescription>Dados fiscais e de garantia.</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Fornecedor</Label>
                  <Input placeholder="Dell Computadores" />
                </div>
                <div className="space-y-2">
                  <Label>Valor de Compra (R$)</Label>
                  <Input type="number" step="0.01" placeholder="5500.00" />
                </div>
                <div className="space-y-2">
                  <Label>Data de Compra</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>Fim da Garantia</Label>
                  <Input type="date" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center gap-2">
                <Scan className="h-5 w-5 text-primary" />
                <CardTitle>Rastreabilidade</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border border-dashed rounded-lg bg-muted/50 flex flex-col items-center gap-2 text-center">
                  <Scan className="h-10 w-10 text-muted-foreground" />
                  <p className="text-sm font-medium">QR Code do Ativo</p>
                  <Button variant="outline" size="sm">Gerar código</Button>
                </div>
                <div className="space-y-2">
                  <Label>Localização Padrão</Label>
                  <Input placeholder="Almoxarifado TI" />
                </div>
                <div className="space-y-2">
                  <Label>Status Inicial</Label>
                  <Select defaultValue="available">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Disponível para uso</SelectItem>
                      <SelectItem value="assigned">Já em uso</SelectItem>
                      <SelectItem value="maintenance">Em manutenção</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center gap-2">
                <Info className="h-5 w-5 text-primary" />
                <CardTitle>Observações</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea placeholder="Informações adicionais..." className="min-h-[100px]" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                <CardTitle>Anexos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:bg-muted/50 transition-colors">
                  <p className="text-xs text-muted-foreground">Arraste a Nota Fiscal (PDF)</p>
                </div>
                <div className="text-[10px] text-muted-foreground text-center">Tamanho máximo 5MB. Formatos: PDF, JPG, PNG.</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
