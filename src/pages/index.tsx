import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { books } from '@site/src/data/books';
import BookCard from '@site/src/components/book';

import { videos } from '@site/src/data/videos';
import VideoCard from '@site/src/components/video';

export default function Home(): JSX.Element {
  return (
    <Layout title="Home" description="Christianity in Tamil">
      <header className="hero hero--primary hero--compact">
        <div className="container">
          <h1 className="hero__title">தமிழில் கிறித்தவம்</h1>
          <h2>Christianity in Tamil</h2>
        </div>
      </header>

      <main>
        {/* Books */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>புத்தகங்கள்</h2>
              <Link className="button button--link" to="/books">
                அனைத்துப் புத்தகங்கள் →
              </Link>
            </div>
            <div className="row">
              {books.slice(0, 3).map((b) => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          </div>
        </section>

        {/* Videos */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>வீடியோக்கள்</h2>
              <Link className="button button--link" to="/videos">
                மேலும் வீடியோக்கள் →
              </Link>
            </div>
            <div className="row">
              {videos.slice(0, 3).map((v) => (
                <VideoCard key={v.id} video={v} />
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="section section--alt">
          <div className="container">
            <h2>குறிக்கோள்</h2>
            <p>
              நல்ல கிறிஸ்தவ நூல்களை தமிழ் பேசும் சமுதாயத்திற்கு கிடைக்கச் செய்வதே இந்த
              இணையத்தளத்தின் நோக்கமாகும்.
            </p>
            <blockquote>
              சத்தியத்தையும் அறிவீர்கள், சத்தியம் உங்களை விடுதலையாக்கும் என்றார்.
              <br />— யோவான் 8:32
            </blockquote>
          </div>
        </section>
      </main>
    </Layout>
  );
}
