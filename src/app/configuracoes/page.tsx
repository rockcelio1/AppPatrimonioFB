"use client";

import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { 
  Settings, 
  Shield, 
  Bell, 
  Globe, 
  Save,
  Building,
  Mail,
  Lock,
  History
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ConfiguracoesPage() {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Configurações salvas",
      description: "As alterações foram aplicadas com sucesso.",
    });
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Settings className="h-8 w-8 text-primary" />
            Configurações
          </h1>
          <p className="text-muted-foreground">Gerencie as preferências e parâmetros globais do sistema de Patrimônio.</p>
        </div>

        <Tabs defaultValue="geral" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:max-w-2xl">
            <TabsTrigger value="geral" className="gap-2">
              <Building className="h-4 w-4" /> Geral
            </TabsTrigger>
            <TabsTrigger value="localizacao" className="gap-2">
              <Globe className="h-4 w-4" /> Localização
            </TabsTrigger>
            <TabsTrigger value="seguranca" className="gap-2">
              <Shield className="h-4 w-4" /> Segurança
            </TabsTrigger>
            <TabsTrigger value="notificacoes" className="gap-2">
              <Bell className="h-4 w-4" /> Notificações
            </TabsTrigger>
          </TabsList>

          <div className="mt-6">
            {/* Geral */}
            <TabsContent value="geral">
              <Card>
                <CardHeader>
                  <CardTitle>Dados da Instituição</CardTitle>
                  <CardDescription>Configure as informações básicas que aparecerão nos termos e relatórios.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Nome da Empresa</Label>
                      <Input id="companyName" defaultValue="Minha Empresa S.A." />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cnpj">CNPJ</Label>
                      <Input id="cnpj" defaultValue="00.000.000/0001-00" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="supportEmail">E-mail de Suporte TI</Label>
                      <Input id="supportEmail" defaultValue="suporte@empresa.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone de Contato</Label>
                      <Input id="phone" defaultValue="(11) 99999-9999" />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t pt-6">
                  <Button onClick={handleSave} className="gap-2">
                    <Save className="h-4 w-4" /> Salvar Alterações
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Localização */}
            <TabsContent value="localizacao">
              <Card>
                <CardHeader>
                  <CardTitle>Regional e Idioma</CardTitle>
                  <CardDescription>Defina o fuso horário e as preferências de data/moeda.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Fuso Horário Automático</Label>
                      <p className="text-xs text-muted-foreground">Detectar fuso horário do navegador.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="lang">Idioma Principal</Label>
                      <Input id="lang" defaultValue="Português (Brasil)" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currency">Moeda Padrão</Label>
                      <Input id="currency" defaultValue="BRL (R$)" disabled />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t pt-6">
                  <Button onClick={handleSave} className="gap-2">
                    <Save className="h-4 w-4" /> Salvar Alterações
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Segurança */}
            <TabsContent value="seguranca">
              <Card>
                <CardHeader>
                  <CardTitle>Políticas de Segurança</CardTitle>
                  <CardDescription>Configure restrições de acesso e auditoria.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="flex items-center gap-2">
                        <Lock className="h-4 w-4" /> Autenticação de Dois Fatores (2FA)
                      </Label>
                      <p className="text-xs text-muted-foreground">Exigir código via app para todos os administradores.</p>
                    </div>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="flex items-center gap-2">
                        <History className="h-4 w-4" /> Log de Auditoria Detalhado
                      </Label>
                      <p className="text-xs text-muted-foreground">Registrar cada clique e visualização de documento.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timeout">Tempo de Sessão Inativa (minutos)</Label>
                    <Input id="timeout" type="number" defaultValue="30" />
                  </div>
                </CardContent>
                <CardFooter className="border-t pt-6">
                  <Button onClick={handleSave} className="gap-2">
                    <Save className="h-4 w-4" /> Salvar Alterações
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Notificações */}
            <TabsContent value="notificacoes">
              <Card>
                <CardHeader>
                  <CardTitle>Alertas de Sistema</CardTitle>
                  <CardDescription>Escolha quais eventos disparam e-mails para a gestão.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Vencimento de Garantia</Label>
                      <p className="text-xs text-muted-foreground">Avisar 30 dias antes do fim da garantia.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Empréstimo Atrasado</Label>
                      <p className="text-xs text-muted-foreground">Alertar imediatamente quando um prazo expirar.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Novo Cadastro de Ativo</Label>
                      <p className="text-xs text-muted-foreground">Enviar resumo diário de novos equipamentos.</p>
                    </div>
                    <Switch />
                  </div>
                </CardContent>
                <CardFooter className="border-t pt-6">
                  <Button onClick={handleSave} className="gap-2">
                    <Save className="h-4 w-4" /> Salvar Alterações
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </AuthenticatedLayout>
  );
}
