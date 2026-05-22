export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="min-h-screen bg-[linear-gradient(180deg,#07111d,#040910)]">{children}</div>;
}
