
import { Header } from "./header";
import { SidebarNav } from "@/components/navigation/sidebar-nav";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Shield } from "lucide-react";

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Sidebar Desktop */}
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col border-r bg-card md:flex">
        <div className="flex h-16 items-center border-b px-6">
          <Shield className="h-6 w-6 text-primary mr-2" />
          <span className="text-xl font-bold tracking-tight text-primary">Nexus Patrimônio</span>
        </div>
        <ScrollArea className="flex-1 py-4">
          <SidebarNav />
        </ScrollArea>
        <div className="mt-auto p-4 border-t">
          <div className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">
            Sincronizado com Manus DB
            <br />
            v2.4.0-stable
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col md:pl-64">
        <Header />
        <main className="flex-1 p-6 md:p-8">
          <div className="mx-auto max-w-7xl space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
