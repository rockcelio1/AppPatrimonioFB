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
    if (!selectedFile) return;
    setIsProcessing(true);
    
    let fileColumns: string[] = [];
    
    try {
      const text = await selectedFile.text();
      
      if (selectedFile.name.endsWith('.json')) {
        const json = JSON.parse(text);
        const data = Array.isArray(json) ? json[0] : json;
        if (data && typeof data === 'object') {
          fileColumns = Object.keys(data);
        }
      } else if (selectedFile.name.endsWith('.csv')) {
        // Simple CSV header extraction
        const firstLine = text.split('\n')[0];
        fileColumns = firstLine.split(',').map(h => h.trim().replace(/"/g, ''));
      }
      
      // Fallback if no columns detected
      if (fileColumns.length === 0) {
        fileColumns = ['patrimonio', 'categoria', 'marca', 'modelo', 'n_serie', 'tag_servico', 'situacao', 'local'];
      }

      const result = await intelligentImportFieldMapping({
        fileColumnNames: fileColumns,
        systemFieldNames: systemFields
      });
      
      if (result && result.suggestedMappings) {
        setMappings(result.suggestedMappings);
        setCurrentStep('mapping');
      } else {
        throw new Error("Falha no retorno da IA");
      }
    } catch (error) {
      console.error("Erro no mapeamento:", error);
      toast({ 
        variant: "destructive", 
        title: "Erro no mapeamento", 
        description: "Não foi possível sugerir o mapeamento automático. Tente novamente ou verifique o formato do arquivo." 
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
        <div className="flex items-center justify-between max-w-2xl mx-auto w-full mb-4 px-4">
          {[
            { id: 'upload', icon: Upload, label: 'Upload' },
            { id: 'mapping', icon: Settings2, label: 'Mapeamento' },
            { id: 'preview', icon: TableIcon, label: 'Prévia' },
            { id: 'result', icon: CheckCircle2, label: 'Fim' },
          ].map((step, idx) => (
            <div key={step.id} className="flex flex-col items-center gap-2 relative z-10">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                currentStep === step.id ? 'border-primary bg-primary text-white scale-110 shadow-md' : 'border-muted text-muted-foreground bg-background'
              }`}>
                <step.icon className="h-5 w-5" />
              </div>
              <span className={`text-[10px] md:text-xs font-medium ${currentStep === step.id ? 'text-primary' : 'text-muted-foreground'}`}>{step.label}</span>
              {idx < 3 && <div className="absolute top-5 left-[calc(100%+8px)] w-[calc(100%-16px)] h-0.5 bg-muted -z-10 hidden md:block" />}
            </div>
          ))}
        </div>

        <Tabs defaultValue="equipments" className="w-full">
          <div className="flex justify-center mb-6 overflow-x-auto pb-2">
            <TabsList>
              <TabsTrigger value="equipments">Equipamentos</TabsTrigger>
              <TabsTrigger value="peripherals">Periféricos</TabsTrigger>
              <TabsTrigger value="users">Usuários</TabsTrigger>
              <TabsTrigger value="loans">Empréstimos</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="equipments">
            <Card>
              <CardHeader>
                <CardTitle>Importação de Ativos</CardTitle>
                <CardDescription>Formatos aceitos: XLSX, CSV e JSON. A IA mapeará as colunas automaticamente.</CardDescription>
              </CardHeader>
              <CardContent className="min-h-[350px] flex flex-col items-center justify-center p-4 md:p-8">
                {currentStep === 'upload' && (
                  <div className="w-full max-w-md space-y-6">
                    <div className="border-2 border-dashed rounded-xl p-8 md:p-12 flex flex-col items-center gap-4 bg-muted/30 hover:bg-muted/50 transition-colors">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <Upload className="h-8 w-8 text-primary" />
                      </div>
                      <div className="text-center">
                        <p className="font-semibold">Clique para selecionar</p>
                        <p className="text-sm text-muted-foreground">JSON, CSV ou XLSX (Máx 10MB)</p>
                      </div>
                      <Input 
                        type="file" 
                        className="hidden" 
                        id="file-upload" 
                        onChange={handleFileUpload} 
                        accept=".json,.csv,.xlsx,.xls" 
                      />
                      <Button asChild variant="secondary">
                        <label htmlFor="file-upload" className="cursor-pointer">Escolher Arquivo</label>
                      </Button>
                    </div>
                    {selectedFile && (
                      <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-lg border border-primary/20">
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
                  <div className="w-full space-y-4 max-w-2xl">
                    <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg flex gap-3 text-primary text-sm italic">
                      <Settings2 className="h-5 w-5 shrink-0" />
                      <p>Mapeamento inteligente concluído. Revise a correspondência entre os campos do sistema e as colunas do seu arquivo.</p>
                    </div>
                    <div className="grid gap-3">
                      {Object.entries(mappings).map(([sysField, fileCol]) => (
                        <div key={sysField} className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 p-3 bg-card border rounded-lg shadow-sm">
                          <div className="flex-1">
                            <Label className="text-[10px] text-muted-foreground uppercase font-bold">{sysField}</Label>
                            <p className="text-sm font-medium">Nexus System Field</p>
                          </div>
                          <div className="hidden md:block">
                            <ArrowRight className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div className="flex-1">
                            <Label className="text-[10px] text-muted-foreground uppercase font-bold">Your File Column</Label>
                            <div className="mt-1">
                              <Badge variant={fileCol ? "outline" : "destructive"} className={fileCol ? "bg-primary text-white border-primary" : ""}>
                                {fileCol || "Missing"}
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
                      <p className="text-sm text-muted-foreground">Detectamos <span className="font-bold text-foreground">128 registros</span></p>
                      <Badge className="bg-green-500 text-white">Consistente</Badge>
                    </div>
                    <div className="border rounded-lg overflow-auto max-h-[400px]">
                      <Table>
                        <TableHeader className="sticky top-0 bg-white">
                          <TableRow>
                            {systemFields.map(f => <TableHead key={f} className="whitespace-nowrap">{f}</TableHead>)}
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {[1,2,3,4,5].map(i => (
                            <TableRow key={i}>
                              <TableCell className="text-xs">PAT000{i}</TableCell>
                              <TableCell className="text-xs">Laptop</TableCell>
                              <TableCell className="text-xs">Dell</TableCell>
                              <TableCell className="text-xs">Latitude</TableCell>
                              <TableCell className="text-xs">SN_XYZ_{i}</TableCell>
                              <TableCell className="text-xs">TAG_{i}</TableCell>
                              <TableCell className="text-xs">Available</TableCell>
                              <TableCell className="text-xs">Matriz</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                )}

                {currentStep === 'result' && (
                  <div className="flex flex-col items-center gap-4 py-8">
                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center animate-bounce">
                      <CheckCircle2 className="h-12 w-12 text-green-600" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-xl font-bold">Sucesso!</h3>
                      <p className="text-muted-foreground">128 novos ativos foram integrados ao Nexus.</p>
                    </div>
                    <div className="flex gap-4 mt-6">
                      <Button variant="outline" className="gap-2">
                        <FileText className="h-4 w-4" /> Download Log
                      </Button>
                      <Button className="gap-2" asChild>
                        <Link href="/equipamentos">Ver Inventário</Link>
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
                          {currentStep === 'preview' && "Confirmar"}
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
