import '@codesense/ui/globals.css';
import type { Metadata } from 'next';
import { AuthProvider } from '@codesense/auth';

export const metadata: Metadata = {
  title: 'CodeSense Academy — Premium Engineering Education',
  description: 'Master systems programming, high-performance architectures, and full-stack software engineering with real-world interactive sandboxes.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#071426] text-[#d7e3fc] min-h-screen flex flex-col antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
