import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Apprikart CRM', description: 'Unified sales, customer and revenue management for Apprikart.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
