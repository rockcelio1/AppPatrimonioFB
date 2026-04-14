"use client";

import { useState, useRef, useEffect } from "react";
import AuthenticatedLayout from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ScanQrCode, Camera, ShieldAlert } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ConferenciaPage() {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Acesso à Câmera Negado',
          description: 'Por favor, habilite as permissões de câmera para usar a conferência rápida.',
        });
      }
    };

    getCameraPermission();
  }, [toast]);

  return (
    <AuthenticatedLayout>
      <div className="flex flex-col gap-6 max-w-2xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <ScanQrCode className="h-8 w-8 text-primary" />
            Conferência Rápida
          </h1>
          <p className="text-muted-foreground">Validação instantânea de ativos via QR Code ou Código de Barras.</p>
        </div>

        <Card className="overflow-hidden">
          <CardHeader className="bg-slate-50 border-b">
            <CardTitle className="text-lg">Scanner Ativo</CardTitle>
            <CardDescription>Aponte a câmera para a etiqueta de patrimônio.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
              
              {hasCameraPermission === false && (
                <div className="absolute inset-0 flex items-center justify-center p-6 bg-slate-900/80 text-white text-center">
                  <div className="space-y-4">
                    <ShieldAlert className="h-12 w-12 text-red-500 mx-auto" />
                    <p className="text-sm font-medium">Permissão de câmera necessária para escanear.</p>
                    <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
                      Tentar Novamente
                    </Button>
                  </div>
                </div>
              )}

              <div className="absolute inset-0 pointer-events-none border-[40px] border-black/20">
                <div className="w-full h-full border-2 border-primary/50 rounded-lg flex items-center justify-center">
                   <div className="w-48 h-48 border-2 border-primary animate-pulse rounded-lg" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
           <Button variant="outline" className="gap-2">
             <Camera className="h-4 w-4" /> Tirar Foto
           </Button>
           <Button className="gap-2">
             <ScanQrCode className="h-4 w-4" /> Digitar Código
           </Button>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
