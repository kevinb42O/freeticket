'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from './AuthProvider';

const PUBLIC_PROVIDER_ROUTES = ['/provider', '/provider/registreren'];

export default function ProviderGuard({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, status } = useAuth();
  const isPublic = PUBLIC_PROVIDER_ROUTES.includes(pathname);
  const hasAccess = session?.activeRole === 'provider';

  useEffect(() => {
    if (!isPublic && status !== 'loading' && !hasAccess) {
      router.replace(`/provider?returnTo=${encodeURIComponent(pathname)}`);
    }
  }, [hasAccess, isPublic, pathname, router, status]);

  if (!isPublic && !hasAccess) {
    return <div className="route-loading"><ShieldCheck size={28} /><span>Beveiligde partneromgeving laden...</span></div>;
  }

  return children;
}