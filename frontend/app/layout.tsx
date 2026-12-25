import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { FleetProvider } from "@/context/FleetProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Metroline | Bus Management",
  description: "Manage buses, routes, and passenger records.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 font-sans text-gray-900">
        <FleetProvider>
          <div className="flex min-h-screen flex-col md:flex-row">
            <Sidebar />
            <main className="min-w-0 flex-1">
              <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">{children}</div>
            </main>
          </div>
        </FleetProvider>
      </body>
    </html>
  );
}
