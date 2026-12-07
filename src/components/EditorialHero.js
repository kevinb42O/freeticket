import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './EditorialHero.module.css';

export default function EditorialHero({
  image,
  imageSizes = '(max-width: 720px) 100vw, 72vw',
  title,
  actionLabel,
  action,
  className = '',
  children,
}) {
  return (
    <header className={`${styles.hero} ${className}`}>
      <div className={styles.heroMedia}>
        <Image src={image} alt="" fill preload sizes={imageSizes} />
      </div>
      <div className={`container ${styles.heroInner}`}>
        <h1>{title}</h1>
        <p>{children}</p>
        {action ?? (
          <Link href="/evenementen" className="btn btn-primary">
            {actionLabel} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        )}
      </div>
    </header>
  );
}
