import PartnerPortal from '@/components/provider/PartnerPortal';

export default async function ProviderListings({ searchParams }) {
  const { aanbod } = await searchParams;
  return <PartnerPortal view="listings" selectedId={typeof aanbod === 'string' ? aanbod : undefined} />;
}
