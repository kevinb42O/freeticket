import AuthScreen from '@/components/auth/AuthScreen';

export default async function ProviderLoginPage({ searchParams }) {
  const { returnTo } = await searchParams;
  return <AuthScreen mode="login" role="provider" returnTo={returnTo} />;
}
