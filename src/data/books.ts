export type Book = {
  id: string;
  title: string;
  image: string;       // e.g. /img/books/book1.jpg
  heyzineUrl: string;  // e.g. https://heyzine.com/flip-book/XXXX
  pdf?: string;        // e.g. /pdfs/book1.pdf  (optional but recommended)
  description: string;
};

export const books: Book[] = [
  {
    id: 'mere-christianity',
    title: 'வெறும் கிறிஸ்தவம்',
    image: '/img/books/mere-christianity.jpg',
    heyzineUrl: 'https://heyzine.com/flip-book/f904721bfc.html',
    pdf: '/pdfs/mere-christianity.pdf',
    description: 'இது அனைவருக்கும் புரியும் வகையில் தெளிவான மற்றும் தர்க்கரீதியான வாதங்களைப் பயன்படுத்தி கிறிஸ்தவ நம்பிக்கைகளை ஆராய்கிறது. பகுத்தறிவு மற்றும் சிந்தனைமிக்க பிரதிபலிப்பு மூலம், கிறிஸ்தவ விசுவாசத்தின் சாராம்சத்தையும் அதன் தார்மீக போதனைகளையும் புரிந்துகொள்ள வாசகர்களுக்கு இது உதவுகிறது.',
  },
  {
    id: 'wsc',
    title: 'ஞான உபதேச வினாவிடை',
    image: '/img/books/wsc.jpg',
    heyzineUrl: 'https://heyzine.com/flip-book/68b3595d31.html',
    pdf: '/pdfs/wsc.pdf',
    description: 'வெஸ்ட்மின்ஸ்டர் ஷார்ட்டர் கேடீசிசம் என்பது கிறிஸ்தவ நம்பிக்கைகளின் சுருக்கமாகும். 107 கேள்விகள் மற்றும் பதில்களை உள்ளடக்கியது, இது கடவுளின் தன்மை, இரட்சிப்பு மற்றும் கிறிஸ்தவ வாழ்க்கை போன்ற முக்கிய இறையியல் கருத்துக்களைப் புரிந்துகொள்வதற்கான கட்டமைப்பை வழங்குகிறது.',
  },
  {
    id: 'muratorian-fragment',
    title: 'முரட்டோரிய சுவடித் துணுக்கு',
    image: '/img/books/muratorian-fragment.png',
    heyzineUrl: 'https://heyzine.com/flip-book/18c1ba29e6.html',
    pdf: '/pdfs/muratorian-fragment.pdf',
    description: 'முரட்டோரிய சுவடித் துணுக்கு என்பது கிறிஸ்தவ நம்பிக்கைகளின் ஆரம்பகால வரலாற்றை ஆராய்கிறது. இது பைபிள் மற்றும் அதன் உரிமைகளைப் பற்றிய முக்கியமான தகவல்களை வழங்குகிறது.',
  },
  {
    id: 'screwtape-letters',
    title: 'சிதைந்த கடிதங்கள்',
    image: '/img/books/screwtape-letters.png',
    heyzineUrl: 'https://heyzine.com/flip-book/c9da47e000.html',
    pdf: '/pdfs/screwtape-letters.pdf',
    description: 'இது ஒரு வேடிக்கையான ஆனால் தீவிரமான புத்தகம், இதில் ஒரு தீய ஆவி இன்னொரு ஆவிக்கு ஒரு நபரை எவ்வாறு கெட்ட விஷயங்களைச் செய்ய வைக்கலாம் என்பது குறித்து கடிதங்களை எழுதுகிறது. இந்த புத்தகம் சரி எது, தவறு எது என்பதைப் பற்றி யோசிக்க வைக்கிறது. அதோடு, நாம் எப்படி சோதிக்கப்படலாம் என்பதையும் காட்டுகிறது.',
  },
  {
    id: 'against-marcionism',
    title: 'Against Marcionism',
    image: '/img/books/against-marcionism.png',
    heyzineUrl: 'https://heyzine.com/flip-book/65ac2ed8e2.html',
    pdf: '/pdfs/against-marcionism.pdf',
    description: 'This work by Tertullian is a detailed refutation of the teachings of Marcion, who proposed a dualistic view of God and rejected the Old Testament. Tertullian defends the unity of God and the validity of both the Old and New Testaments, providing a strong theological argument against Marcionism.',
  },
];
