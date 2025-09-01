import "./globals.css";
import Navbar from "./components/Navbar"; // ⬅️ Import your Navbar component

export const metadata = {
  title: "DevNotes",
  description: "A markdown notes app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar Component */}
        <Navbar />

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
