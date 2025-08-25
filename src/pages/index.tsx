import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home(): JSX.Element {
  return (
    <Layout title="Home" description="Christianity in Tamil">
      <header className="hero hero--primary">
        <div className="container">
          <h1 className="hero__title">Christianity in Tamil</h1>
          <p className="hero__subtitle">
            Bible • History • Theology — in Tamil (தமிழில்)
          </p>
          <Link className="button button--secondary button--lg" to="/about">
            Learn More
          </Link>
        </div>
      </header>

      {/* 🔽 Added Mission Section */}
      <main>
        <section className="container margin-vert--lg">
          <h2>குறிக்கோள்</h2>
          <p>
            நல்ல கிறிஸ்தவ நூல்களை தமிழ் பேசும் சமுதாயத்திற்கு கிடைக்கச் செய்வதே இந்த
            இணையத்தளத்தின் நோக்கமாகும்.
          </p>
          <blockquote>
            சத்தியத்தையும் அறிவீர்கள், சத்தியம் உங்களை விடுதலையாக்கும் என்றார்.
            <br /> — யோவான் 8:32
          </blockquote>
        </section>
      </main>
    </Layout>
  );
}
