import Navbar from '@/components/Navbar';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin — FreeTicket Oostende',
};

export default function AdminLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="admin-shell">
        {children}
      </main>
    </>
  );
}
