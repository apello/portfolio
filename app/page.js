import Image from 'next/image';
import Link from 'next/link';
import ArrowLink from '@/components/arrow-link';
import { getPosts, getPhotos } from '@/lib/content';

export default function Home() {
  const posts = getPosts().slice(0, 3);
  const photos = getPhotos().slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Abdirahman<br />Nur<span className="period">.</span></h1>
          <p className="hero-intro">Software engineer interested in building thoughtful systems and things that make a difference.</p>
          <p className="hero-detail">Currently at General Motors. Previously at Amazon and JPMorgan Chase.</p>
          <ArrowLink href="/experience" className="primary-link">Explore my experience</ArrowLink>
          <div className="social-links"><a href="https://www.linkedin.com/in/abdirahman-nur/">LinkedIn <span aria-hidden="true">↗</span></a><a href="https://github.com/apello">GitHub <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="portrait-wrap"><Image src="/portrait.png" alt="Abdirahman Nur" width={400} height={400} priority className="portrait" /></div>
      </section>
      <section className="home-section">
        <div className="section-heading"><div><h2>A little more about me</h2><p>Work, ideas, and the world through my lens.</p></div></div>
        <div className="pathways">
          <Link className="pathway gold" href="/experience"><div><h3>Experience</h3><p>Engineering, projects, and the work behind them.</p></div><b aria-hidden="true">↗</b></Link>
          <Link className="pathway" href="/blog"><div><h3>Writing</h3><p>Notes, ideas, and stories along the way.</p></div><b aria-hidden="true">↗</b></Link>
          <Link className="pathway" href="/photography"><div><h3>Photography</h3><p>Moments worth taking a closer look at.</p></div><b aria-hidden="true">↗</b></Link>
        </div>
      </section>
      {(posts.length > 0 || photos.length > 0) && <section className="home-section latest">
        {posts.length > 0 && <div><div className="section-heading"><h2>Recent writing</h2><ArrowLink href="/blog">All writing</ArrowLink></div>{posts.map(post => <Link className="list-row" href={`/blog/${post.slug}`} key={post.slug}><span>{post.title}</span><time>{post.date}</time></Link>)}</div>}
        {photos.length > 0 && <div><div className="section-heading"><h2>Recent photographs</h2><ArrowLink href="/photography">All photographs</ArrowLink></div><div className="photo-grid compact">{photos.map(photo => <Link href={`/photography/${photo.slug}`} key={photo.slug}><img src={photo.image} alt={photo.alt} /><span>{photo.title}</span></Link>)}</div></div>}
      </section>}
    </>
  );
}
