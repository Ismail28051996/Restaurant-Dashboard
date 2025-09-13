import "./globals.css";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export const metadata = {
  title: "Restaurant Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col min-h-0">
          <Header />
          <main className="flex-1 p-6 bg-white">
              {children} {/* 👈 Yaha pages ka content aayega */}
            </main>
        </div>
      </body>
    </html>
    
  );
}
