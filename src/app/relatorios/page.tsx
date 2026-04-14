"use client";

import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, TrendingUp, BarChart3, PieChart as PieChartIcon } from "lucide-react";

export default function RelatoriosPage() {
  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Relatórios</h1>
          <p className="text-muted-foreground">Extração de dados e indicadores de performance do patrimônio.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Inventário Geral
              </CardTitle>
              <CardDescription>Lista completa de ativos com valores e status.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full gap-2" variant="outline">
                <Download className="h-4 w-4" /> Exportar CSV
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Custos de Manutenção
              </CardTitle>
              <CardDescription>Resumo de gastos com reparos por período.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full gap-2" variant="outline">
                <Download className="h-4 w-4" /> Exportar PDF
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <PieChartIcon className="h-5 w-5 text-primary" />
                Depreciação
              </CardTitle>
              <CardDescription>Cálculo de desvalorização contábil dos ativos.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full gap-2" variant="outline">
                <Download className="h-4 w-4" /> Gerar Planilha
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
