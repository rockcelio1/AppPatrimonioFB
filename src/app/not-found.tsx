
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-4">
      <div className="bg-white p-12 rounded-2xl shadow-xl flex flex-col items-center gap-6 max-w-lg w-full text-center">
        <div className="bg-red-50 p-6 rounded-full">
          <ShieldAlert className="h-16 w-16 text-red-500" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">404</h1>
          <h2 className="text-xl font-semibold text-slate-700">Página não encontrada</h2>
          <p className="text-muted-foreground">O recurso que você está tentando acessar não existe ou foi movido.</p>
        </div>
        <Button asChild className="bg-primary hover:bg-primary/90">
          <Link href="/dashboard">Voltar para o Início</Link>
        </Button>
      </div>
    </div>
  );
}
