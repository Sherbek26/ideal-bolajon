import type { Metadata } from 'next';
import { AdminApp } from '@/admin/AdminApp';

export const metadata: Metadata = { title: 'Ideal Bolajon — xodimlar paneli', robots: { index: false } };
export default function AdminPage() { return <AdminApp />; }
