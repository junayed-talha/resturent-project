
import type { Metadata } from "next";
import { ToastContainer } from "react-toastify";

import "./globals.css";
import "react-toastify/dist/ReactToastify.css";

export const metadata: Metadata = {
  title: "Junayed Talha | Full Stack Developer",
  description:
    "Portfolio of Junayed Talha, Full Stack Web Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="min-h-screen flex flex-col"
        suppressHydrationWarning
      >
        {children}

        <ToastContainer
          position="top-right"
          autoClose={3000}
          theme="dark"
          newestOnTop
        />
      </body>
    </html>
  );
}
