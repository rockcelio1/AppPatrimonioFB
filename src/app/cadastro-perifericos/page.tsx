
"use client";

import { useState } from "react";
import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Hash, 
  Barcode, 
  X, 
  Plus,
  ArrowLeft
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function CadastroPerifericosPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ 
      title: "Periférico cadastrado", 
      description: "O novo periférico foi registrado com sucesso." 
    });
    router.push("/equipamentos");
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col items-center justify-center py-4">
        <Card className="w-full max-w-2xl shadow-lg border-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-7">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Plus className="h-5 w-5" /> Novo Periferico
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
              <X className="h-5 w-5 text-muted-foreground" />
            </Button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="categoria" className="text-sm font-semibold">Categoria *</Label>
                <Select required>
                  <SelectTrigger id="categoria" className="w-[180px] bg-white border-slate-200">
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
                  <Input 
                    id="marca" 
                    placeholder="Ex: Logitech" 
                    className="bg-slate-50/50 border-slate-200 focus-visible:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="modelo" className="text-sm font-semibold text-slate-700">Modelo</Label>
                  <Input 
                    id="modelo" 
                    placeholder="Ex: M185" 
                    className="bg-slate-50/50 border-slate-200 focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="patrimonio" className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                    <Hash className="h-3.5 w-3.5 text-slate-400" /> Patrimonio/Tombo
                  </Label>
                  <Input 
                    id="patrimonio" 
                    placeholder="Numero de patrimonio" 
                    className="bg-slate-50/50 border-slate-200 focus-visible:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serial" className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                    <Barcode className="h-3.5 w-3.5 text-slate-400" /> Numero de Serie
                  </Label>
                  <Input 
                    id="serial" 
                    placeholder="Serial do periferico" 
                    className="bg-slate-50/50 border-slate-200 focus-visible:ring-primary"
                  />
                </div>
              </div>

              <p className="text-xs text-muted-foreground mt-4">
                QR Code e codigo de barras serao gerados automaticamente.
              </p>

              <div className="flex justify-end gap-3 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => router.back()}
                  className="rounded-lg px-6 border-slate-200"
                >
                  Cancelar
                </Button>
                <Button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 gap-2"
                >
                  <Plus className="h-4 w-4" /> Cadastrar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AuthenticatedLayout>
  );
}
