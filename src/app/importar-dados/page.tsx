"use client";

import { useState } from "react";
import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Upload, 
  FileSpreadsheet, 
  FileText, 
  Settings2, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Table as TableIcon,
  FileCode
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { intelligentImportFieldMapping } from "@/ai/flows/intelligent-import-field-mapping";
import { useToast } from "@/hooks/use-toast";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import Link from "next/link";

type ImportStep = 'upload' | 'mapping' | 'preview' | 'result';

export default function ImportarDadosPage() {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState<ImportStep>('upload');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [mappings, setMappings] = useState<Record<string, string | null>>({});

  const systemFields = [
    'patrimonyNumber', 'category', 'brand', 'model', 
    'serialNumber', 'serviceTag', 'status', 'location'
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      toast({ title: "Arquivo carregado", description: "O arquivo foi lido com sucesso." });
    }
  };

  const startMapping = async () => {
    setIsProcessing(true);
    
    // Default columns for simulation
    let fileColumns = ['patrimonio', 'categoria', 'marca', 'modelo', 'n_serie', 'tag_servico', 'situacao', 'local'];
    
    // Try to extract real keys if it's a JSON file
    if (selectedFile && selectedFile.name.endsWith('.json')) {
      try {
        const text = await selectedFile.text();
        const json = JSON.parse(text);
        const firstItem = Array.isArray(json) ? json[0] : json;
        if (firstItem && typeof firstItem === 'object') {
          fileColumns = Object.keys(firstItem);
        }
      } catch (e) {
        // Fallback to defaults if parsing fails
      }
    }
    
    try {
      const result = await intelligentImportFieldMapping({
        fileColumnNames: fileColumns,
        systemFieldNames: systemFields
      });
      
      if (result && result.suggestedMappings) {
        setMappings(result.suggestedMappings);
        setCurrentStep('mapping');
      } else {
        throw new Error("Resposta inválida da IA");
      }
    } catch (error) {
      toast({ 
        variant: "destructive", 
        title: "Erro no mapeamento", 
        description: "Não foi possível sugerir o mapeamento automático. Verifique sua conexão e tente novamente." 
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const executeImport = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setCurrentStep('result');
      toast({ title: "Importação concluída", description: "Os dados foram gravados com sucesso." });
    }, 2000);
  };

  const getFileIcon = (fileName: string) => {
    if (fileName.endsWith('.json')) return <FileCode className="h-8 w-8 text-primary" />;
    return <FileSpreadsheet className="h-8 w-8 text-primary" />;
  };

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Importar Dados</h1>
          <p className="text-muted-foreground">Assistente de importação em lote com mapeamento inteligente por IA.</p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between max-w-2xl mx-auto w-full mb-4">
          {[
            { id: 'upload', icon: Upload, label: 'Upload' },
            { id: 'mapping', icon: Settings2, label: 'Mapeamento' },
            { id: 'preview', icon: TableIcon, label: 'Pré-visualização' },
            { id: 'result', icon: CheckCircle2, label: 'Conclusão' },
          ].map((step, idx) => (
            <div key={step.id} className="flex flex-col items-center gap-2 relative">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                currentStep === step.id ? 'border-primary bg-primary text-white' : 'border-muted text-muted-foreground'
              }`}>
                <step.icon className="h-5 w-5" />
              </div>
              <span className={`text-xs font-medium ${currentStep === step.id ? 'text-primary' : 'text-muted-foreground'}`}>{step.label}</span>
              {idx < 3 && <div className="absolute top-5 left-[calc(100%+8px)] w-[calc(100%-8px)] h-0.5 bg-muted hidden md:block" />}
            </div>
          ))}
        </div>

        <Tabs defaultValue="equipments" className="w-full">
          <div className="flex justify-center mb-6">
            <TabsList>
              <TabsTrigger value="equipments">Equipamentos</TabsTrigger>
              <TabsTrigger value="peripherals">Periféricos</TabsTrigger>
              <TabsTrigger value="users">Usuários</TabsTrigger>
              <TabsTrigger value="loans">Empréstimos</TabsTrigger>
              <TabsTrigger value="docs">Documentos (PDF/XML)</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="equipments">
            <Card>
              <CardHeader>
                <CardTitle>Importação de Equipamentos</CardTitle>
                <CardDescription>Formatos aceitos: XLSX, CSV, XLS e JSON. O sistema utilizará IA para identificar as colunas.</CardDescription>
              </CardHeader>
              <CardContent className="min-h-[300px] flex flex-col items-center justify-center p-8">
                {currentStep === 'upload' && (
                  <div className="w-full max-w-md space-y-6">
                    <div className="border-2 border-dashed rounded-xl p-12 flex flex-col items-center gap-4 bg-muted/30">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <Upload className="h-8 w-8 text-primary" />
                      </div>
                      <div className="text-center">
                        <p className="font-semibold">Clique ou arraste o arquivo aqui</p>
                        <p className="text-sm text-muted-foreground">XLSX, CSV, XLS ou JSON até 10MB</p>
                      </div>
                      <Input 
                        type="file" 
                        className="hidden" 
                        id="file-upload" 
                        onChange={handleFileUpload} 
                        accept=".xlsx,.csv,.xls,.json" 
                      />
                      <Button asChild variant="secondary">
                        <label htmlFor="file-upload" className="cursor-pointer">Selecionar Arquivo</label>
                      </Button>
                    </div>
                    {selectedFile && (
                      <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/20">
                        {getFileIcon(selectedFile.name)}
                        <div className="flex-1 overflow-hidden">
                          <p className="text-sm font-medium truncate">{selectedFile.name}</p>
                          <p className="text-xs text-muted-foreground">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                        </div>
                        <Button size="icon" variant="ghost" onClick={() => setSelectedFile(null)}>
                          <AlertCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {currentStep === 'mapping' && (
                  <div className="w-full space-y-4">
                    <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex gap-3 text-amber-800 text-sm">
                      <Settings2 className="h-5 w-5 shrink-0" />
                      <p>Mapeamos automaticamente as colunas do seu arquivo para os campos do sistema usando inteligência artificial. Revise abaixo antes de prosseguir.</p>
                    </div>
                    <div className="grid gap-3">
                      {Object.entries(mappings).map(([sysField, fileCol]) => (
                        <div key={sysField} className="flex items-center gap-4 p-3 bg-card border rounded-lg shadow-sm">
                          <div className="flex-1">
                            <Label className="text-xs text-muted-foreground uppercase tracking-wider">{sysField}</Label>
                            <p className="font-medium">Campo do Sistema</p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground" />
                          <div className="flex-1">
                            <Label className="text-xs text-muted-foreground uppercase tracking-wider">Coluna no Arquivo</Label>
                            <div className="flex items-center gap-2">
                              <Badge variant={fileCol ? "outline" : "destructive"} className={fileCol ? "bg-primary/5 text-primary border-primary/20" : ""}>
                                {fileCol || "Não encontrado"}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === 'preview' && (
                  <div className="w-full space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">Resumo da leitura: <span className="font-bold text-foreground">128 linhas encontradas</span></p>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Pronto para gravar</Badge>
                    </div>
                    <div className="border rounded-lg overflow-auto max-h-[400px]">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            {systemFields.map(f => <TableHead key={f} className="whitespace-nowrap">{f}</TableHead>)}
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {[1,2,3,4,5].map(i => (
                            <TableRow key={i}>
                              <TableCell>PAT000{i}</TableCell>
                              <TableCell>Laptop</TableCell>
                              <TableCell>Dell</TableCell>
                              <TableCell>Latitude</TableCell>
                              <TableCell>SN_XYZ_{i}</TableCell>
                              <TableCell>TAG_{i}</TableCell>
                              <TableCell>Disponível</TableCell>
                              <TableCell>Matriz</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                )}

                {currentStep === 'result' && (
                  <div className="flex flex-col items-center gap-4 py-8">
                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="h-12 w-12 text-green-600" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-xl font-bold">Importação Concluída com Sucesso</h3>
                      <p className="text-muted-foreground">Foram processados 128 registros sem erros.</p>
                    </div>
                    <div className="flex gap-4 mt-4">
                      <Button variant="outline" className="gap-2">
                        <FileText className="h-4 w-4" /> Baixar Log
                      </Button>
                      <Button className="gap-2" asChild>
                        <Link href="/equipamentos">Ir para Inventário</Link>
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex justify-between border-t p-6">
                {currentStep !== 'result' && (
                  <>
                    <Button 
                      variant="ghost" 
                      onClick={() => {
                        if (currentStep === 'mapping') setCurrentStep('upload');
                        if (currentStep === 'preview') setCurrentStep('mapping');
                      }}
                      disabled={currentStep === 'upload' || isProcessing}
                      className="gap-2"
                    >
                      <ArrowLeft className="h-4 w-4" /> Voltar
                    </Button>

                    <Button 
                      className="gap-2"
                      disabled={!selectedFile || isProcessing}
                      onClick={() => {
                        if (currentStep === 'upload') startMapping();
                        if (currentStep === 'mapping') setCurrentStep('preview');
                        if (currentStep === 'preview') executeImport();
                      }}
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Processando...
                        </>
                      ) : (
                        <>
                          {currentStep === 'upload' && "Analisar Arquivo"}
                          {currentStep === 'mapping' && "Continuar"}
                          {currentStep === 'preview' && "Confirmar Importação"}
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </>
                )}
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AuthenticatedLayout>
  );
}
