import React from 'react';
import Layout from '@theme/Layout';
import { books } from '@site/src/data/books';
import BookCard from '@site/src/components/book';

export default function BooksPage(): JSX.Element {
  return (
    <Layout title="Books (புத்தகங்கள்)" description="Books / புத்தகங்கள் பட்டியல்">
      <main className="container margin-vert--lg">
        <header style={{ marginBottom: '1rem' }}>
          <h1>புத்தகங்கள் (Books)</h1>
          <p style={{ margin: 0 }}>
            கீழே உள்ள புத்தகங்களின் அட்டைபடங்களை கிளிக் செய்து நேரடியாக PDF ஐத் திறக்கலாம்.
          </p>
        </header>

        {books.length === 0 ? (
          <p>புத்தகங்கள் விரைவில் சேர்க்கப்படும்…</p>
        ) : (
          <div className="row books-grid">
            {books.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        )}
      </main>
    </Layout>
  );
}
