import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import { SearchProvider } from "@/context/SearchContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SearchProvider>

      <div className="min-h-screen bg-slate-50 flex">

        <Sidebar />

        <div className="flex-1 flex flex-col">

          <Topbar />

          <main className="flex-1 p-6 md:p-8">
            {children}
          </main>

        </div>

      </div>

    </SearchProvider>
  );
}