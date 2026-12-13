import Link from 'next/link';
import ArrowIcon from '@/components/arrow-icon';

export default function ArrowLink({ href, children, className = '' }) {
  return <Link href={href} className={`arrow-link ${className}`}><ArrowIcon /><span>{children}</span></Link>;
}
