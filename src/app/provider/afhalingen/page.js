import PartnerPortal from '@/components/provider/PartnerPortal';

export default async function ProviderPickups({ searchParams }) {
  const { code } = await searchParams;
  return <PartnerPortal view="pickups" initialCode={typeof code === 'string' ? code : undefined} />;
}
