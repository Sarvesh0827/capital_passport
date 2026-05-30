import { Header } from "./Header";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header compact />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
