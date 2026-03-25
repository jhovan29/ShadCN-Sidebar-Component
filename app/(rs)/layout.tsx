import {
  SidebarProvider,
  SidebarTrigger,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";
import CustomSidebar from "@/components/custom.sidebar";
import "@/app/globals.css";

export default async function RSLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar variant="floating" collapsible="icon">
        <CustomSidebar />
      </Sidebar>
      <SidebarInset>
        <main>
          <SidebarTrigger className="cursor-pointer" />
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
