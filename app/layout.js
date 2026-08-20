import "./globals.css";

export const metadata = {
  title: "Tenant Platform POC",
  description: "A multi-tenant website platform proof of concept",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
