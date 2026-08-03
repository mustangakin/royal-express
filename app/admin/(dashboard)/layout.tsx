import Sidebar from "@/components/admin/Sidebar";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adminEmail = process.env.ADMIN_EMAIL ?? "";

  return (
    <div className="min-h-screen bg-ink">
      <Sidebar adminEmail={adminEmail} />
      <main className="ml-[280px] min-h-screen">{children}</main>
    </div>
  );
}
