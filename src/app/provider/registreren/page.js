import AuthScreen from '@/components/auth/AuthScreen';

export const metadata = { title: 'Partner worden — FreeTicket' };

export default async function ProviderRegisterPage({ searchParams }) {
  const { returnTo } = await searchParams;
  return <AuthScreen mode="register" role="provider" returnTo={returnTo} />;
}