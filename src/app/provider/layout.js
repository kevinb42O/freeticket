import Navbar from '@/components/Navbar';
import ProviderGuard from '@/components/auth/ProviderGuard';

export const metadata = {
  title: 'Partner Portal — FreeTicket Oostende',
};

export default function ProviderLayout({ children }) {
  return (
    <>
      <Navbar />
      <ProviderGuard><main>{children}</main></ProviderGuard>
    </>
  );
}
