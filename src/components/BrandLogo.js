import Image from 'next/image';

export default function BrandLogo({ onLight = false, loading = 'lazy' }) {
  return (
    <Image
      src={onLight ? '/freeticket-logo-dark.png' : '/freeticket-logo.png'}
      alt="FreeTicket"
      width={960}
      height={212}
      sizes="(max-width: 900px) 140px, 162px"
      loading={loading}
      className="brand-logo-image"
    />
  );
}
