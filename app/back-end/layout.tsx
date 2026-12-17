import Header from "@/components/back-end/Header";
import Sidebar from "@/components/back-end/Sidebar";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#060b0a]">

      <Header />

      <div className="flex flex-col lg:flex-row">
        <Sidebar />

        <main className="min-w-0 flex-1 p-6">
          {children}
        </main>
      </div>

    </div>
  );
}