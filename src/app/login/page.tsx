
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Loader2, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { getAuth } from "@/firebase";
import { initiateAnonymousSignIn, initiateEmailSignIn } from "@/firebase/non-blocking-login";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const enterTestMode = () => {
    setIsLoading(true);
    // Realiza login anônimo para evitar erros de "auth: null" nas regras de segurança
    try {
      const auth = getAuth();
      initiateAnonymousSignIn(auth);
      
      sessionStorage.setItem("isTestMode", "true");
      sessionStorage.setItem("testSessionStart", Date.now().toString());
      
      setTimeout(() => {
        setIsLoading(false);
        toast({
          title: "Modo de Teste Ativado",
          description: "Você entrou como convidado. Os dados são simulados.",
        });
        router.push("/dashboard");
      }, 1000);
    } catch (error) {
      console.error("Erro ao iniciar modo teste:", error);
      setIsLoading(false);
    }
  };

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    
    if (email.toLowerCase() === "teste" && password.toLowerCase() === "teste") {
      enterTestMode();
      return;
    }

    setIsLoading(true);
    try {
      const auth = getAuth();
      initiateEmailSignIn(auth, email, password);
      sessionStorage.removeItem("isTestMode");
      
      // O redirecionamento é tratado pelo listener de auth no FirebaseProvider
      // mas forçamos para garantir fluidez na UX
      setTimeout(() => {
        setIsLoading(false);
        router.push("/dashboard");
      }, 1500);
    } catch (error) {
      setIsLoading(false);
      toast({
        variant: "destructive",
        title: "Erro de Autenticação",
        description: "Verifique suas credenciais e tente novamente.",
      });
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md shadow-xl border-t-4 border-t-primary">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-primary/10 p-3">
              <Shield className="h-10 w-10 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">Patrimônio</CardTitle>
          <CardDescription>
            Acesse o painel de gestão de ativos
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Usuário ou E-mail</Label>
              <Input 
                id="email" 
                placeholder="nome@empresa.com" 
                required 
                className="focus-visible:ring-primary"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Senha</Label>
                <Button variant="link" size="sm" className="px-0 font-normal h-auto text-muted-foreground">
                  Esqueceu a senha?
                </Button>
              </div>
              <Input 
                id="password" 
                type="password" 
                required 
                className="focus-visible:ring-primary"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Autenticando...
                </>
              ) : (
                "Entrar no Sistema"
              )}
            </Button>
          </form>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Ou experimente agora</span>
            </div>
          </div>

          <Button 
            variant="outline" 
            className="w-full border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-700 gap-2" 
            onClick={enterTestMode}
            disabled={isLoading}
          >
            <FlaskConical className="h-4 w-4" />
            Entrar como Convidado (Modo Teste)
          </Button>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <p className="text-center text-xs text-muted-foreground">
            Patrimônio v2.4.0 - Suporte de TI
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
