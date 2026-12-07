import AuthScreen from '@/components/auth/AuthScreen';

export const metadata = { title: 'Inloggen — FreeTicket' };

export default async function LoginPage({ searchParams }) {
  const { returnTo } = await searchParams;
  return <AuthScreen mode="login" role="consumer" returnTo={returnTo} />;
}