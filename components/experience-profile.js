import Image from 'next/image';
import ArrowLink from '@/components/arrow-link';

export default function ExperienceProfile() {
  return <div className="experience-profile">
    <div className="experience-profile-heading">
      <h2>Abdirahman Nur</h2>
      <Image src="/portrait.png" alt="Abdirahman Nur" width={64} height={64} className="portrait" />
    </div>
    <p>Software engineer interested in building thoughtful systems and things that make a difference.</p>
    <div className="experience-profile-links">
      <ArrowLink href="https://www.linkedin.com/in/abdirahman-nur/">linkedin</ArrowLink>
      <ArrowLink href="https://github.com/apello">github</ArrowLink>
      <ArrowLink href="/blog">writing</ArrowLink>
      <ArrowLink href="/photography">photos</ArrowLink>
    </div>
  </div>;
}
