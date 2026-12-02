import "./google-name.css";
import './globals.css';

const baseUrl = 'https://rokujo-kawarain-san.vercel.app';

const originalMetadata = {
  metadataBase: new URL(baseUrl),
  title: '六条河原院 讃｜京都・清水五条の和食・懐石料理',
  description: '六条河原院 讃は、京都市下京区・清水五条エリアの和食・懐石料理店です。住所、電話番号、営業時間、予約方法、アクセス、公式サイト、Instagramなどの店舗情報をご案内します。',
  alternates: { canonical: '/' },
  openGraph: {
    title: '六条河原院 讃｜京都・清水五条の和食・懐石料理',
    description: '京都市下京区南京極町、清水五条駅近くの和食・懐石料理店。店舗情報、予約、アクセスをご案内します。',
    url: baseUrl,
    siteName: '六条河原院 讃',
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: { card: 'summary', title: '六条河原院 讃｜京都 和食・懐石料理', description: '京都・清水五条の六条河原院 讃。店舗情報、予約、アクセスをご案内します。' },
  robots: { index: true, follow: true },
  verification: { google: 'ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM' },
};

export default function RootLayout({ children }) {
  return <html lang="ja"><body>{children}</body></html>;
}

export const metadata = {...originalMetadata, title:"六条河原院 讃｜京都 和食・懐石料理", openGraph:{...originalMetadata.openGraph,title:"六条河原院 讃｜京都 和食・懐石料理"},twitter:{...originalMetadata.twitter,title:"六条河原院 讃｜京都 和食・懐石料理"}};
