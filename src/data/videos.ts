export type Video = {
  id: string;          // local id
  title: string;
  youtubeId: string;   // e.g. "dQw4w9WgXcQ"
  description?: string;
};

export const videos: Video[] = [
  {
    id: 'v1',
    title: 'வெறும் கிறிஸ்தவம் - முகவுரை',
    youtubeId: '9MMf0Ebmu7Q',
  },
  {
    id: 'v2',
    title: 'Proof for Holy Bible is word of God - பரிசுத்த வேதாகமம் தேவனுடைய வார்த்தை',
    youtubeId: 'l1TMaNNu4ls',
  },
  {
    id: 'v3',
    title: 'வினா-விடாப் போதனைகள் - 1',
    youtubeId: 'Kpja0TgmP-M',
  },
  // Add more…
];

// Helpers (optional)
export const youtubeWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const youtubeThumbUrl = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
