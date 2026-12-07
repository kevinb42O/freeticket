import AuthScreen from '@/components/auth/AuthScreen';

export const metadata = { title: 'Account aanmaken — FreeTicket' };

export default async function RegisterPage({ searchParams }) {
  const { returnTo } = await searchParams;
  return <AuthScreen mode="register" role="consumer" returnTo={returnTo} />;
}