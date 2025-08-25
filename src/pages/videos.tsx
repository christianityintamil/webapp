import React from 'react';
import Layout from '@theme/Layout';
import { videos } from '@site/src/data/videos';
import VideoCard from '@site/src/components/video';

export default function VideosPage(): JSX.Element {
  return (
    <Layout title="Videos (வீடியோக்கள்)" description="Videos / வீடியோக்கள் பட்டியல்">
      <main className="container margin-vert--lg">
        <header style={{ marginBottom: '1rem' }}>
          <h1>வீடியோக்கள் (Videos)</h1>
          <p style={{ margin: 0 }}>YouTube தளத்தில் காண்க.</p>
        </header>

        {videos.length === 0 ? (
          <p>வீடியோக்கள் விரைவில் சேர்க்கப்படும்…</p>
        ) : (
          <div className="row videos-grid">
            {videos.map((v) => (
              <VideoCard key={v.id} video={v} showDescription={false} />
            ))}
          </div>
        )}
      </main>
    </Layout>
  );
}
