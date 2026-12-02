const store = {
  name: "六条河原院 讃｜京都 和食・懐石料理",
  romanized: 'Rokujō Kawara-in San',
  asciiName: 'Rokujo Kawara-in San',
  address: '京都府京都市下京区南京極町78',
  phone: '075-341-7339',
  hours: ['昼 11:30〜14:00', '夜 18:00〜21:00'],
  closed: '水曜日',
  official: 'https://san.shintaro.me/index.html',
  instagram: 'https://www.instagram.com/washoku_san/',
  maps: 'https://www.google.com/maps/search/?api=1&query=%E5%85%AD%E6%9D%A1%E6%B2%B3%E5%8E%9F%E9%99%A2%20%E8%AE%83%20%E4%BA%AC%E9%83%BD%E5%BA%9C%E4%BA%AC%E9%83%BD%E5%B8%82%E4%B8%8B%E4%BA%AC%E5%8C%BA%E5%8D%97%E4%BA%AC%E6%A5%B5%E7%94%BA78',
};

const relatedLinks = [
  ['公式サイト', store.official, '店舗公式'],
  ['公式Instagram', store.instagram, '店舗公式SNS'],
  ['Googleマップ', store.maps, '地図・経路'],
  ['電話で予約・問い合わせ', `tel:${store.phone}`, '店舗へ直接'],
  ['食べログ 店舗ページ', 'https://tabelog.com/kyoto/A2601/A260301/26032188/', '第三者掲載'],
  ['一休.comレストラン', 'https://restaurant.ikyu.com/t/g91-%E6%87%90%E7%9F%B3%E6%96%99%E7%90%86/kyoto/?spot_id=5079', '予約サイト'],
  ['Yahoo!マップ 店舗ページ', 'https://map.yahoo.co.jp/v3/place/gzPTqs5svsM', '第三者掲載'],
];

const jaBases = ["六条河原院 讃｜京都 和食・懐石料理",'六条河原院讃','ろくじょうかわらいん さん','京都 和食','京都 日本料理','京都 懐石料理','京都 会席料理','清水五条 和食','清水五条 日本料理','清水五条 懐石','下京区 和食','下京区 日本料理','南京極町 和食','高瀬川 和食','河原町五条 和食','五条 和食','五条 日本料理','七条 和食','京都駅 和食','京都 予約制 和食'];
const jaIntents = ['店舗情報','住所','電話番号','営業時間','定休日','予約','電話予約','アクセス','地図','Googleマップ','公式サイト','Instagram','メニュー','昼営業','夜営業','懐石','会席','日本料理店','清水五条駅近く','京都市下京区'];
const jaKeywords = jaBases.flatMap((base) => jaIntents.map((intent) => `${base} ${intent}`)).slice(0, 200);

const enBases = ['Rokujo Kawara-in San','Rokujō Kawara-in San','Washoku San Kyoto','San Kyoto restaurant','Kyoto Japanese restaurant','Kyoto kaiseki restaurant','Kyoto washoku restaurant','Kiyomizu-Gojo restaurant','Kiyomizu Gojo kaiseki','Shimogyo Ward restaurant','Minamikyogokucho restaurant','Takase River restaurant','Gojo Japanese restaurant','Shichijo Japanese restaurant','Kyoto Station Japanese dining','Japanese cuisine Kyoto','Kaiseki dining Kyoto','Traditional Japanese cuisine Kyoto','Japanese dinner Kyoto','Japanese lunch Kyoto'];
const enIntents = ['restaurant information','address','phone number','business hours','closing day','reservation','phone reservation','access','directions','Google Maps','official website','Instagram','menu information','lunch hours','dinner hours','kaiseki cuisine','Japanese cuisine','near Kiyomizu-Gojo Station','Shimogyo Kyoto','Kyoto dining guide'];
const enKeywords = enBases.flatMap((base) => enIntents.map((intent) => `${base} ${intent}`)).slice(0, 200);

const faqs = [
  ['六条河原院 讃はどこにありますか？', `${store.address}にあります。京阪本線・清水五条駅から徒歩圏内です。`],
  ['六条河原院 讃の営業時間は？', '掲載情報では、昼は11:30〜14:00、夜は18:00〜21:00です。営業状況は変わる場合があるため、来店前に店舗へご確認ください。'],
  ['定休日はいつですか？', '掲載情報では水曜日です。臨時休業などは店舗へ直接ご確認ください。'],
  ['予約はできますか？', `予約可と案内されています。電話（${store.phone}）または掲載の予約サイトからご確認ください。`],
  ['どのような料理のお店ですか？', '日本料理、懐石・会席料理の店舗として案内されています。季節の食材と器を大切にした料理が紹介されています。'],
  ['最寄り駅はどこですか？', '京阪本線の清水五条駅です。七条駅、京都市営地下鉄の五条駅からも周辺エリアへアクセスできます。'],
  ['Where is Rokujo Kawara-in San?', 'It is located at 78 Minamikyogokucho, Shimogyo Ward, Kyoto, within walking distance of Kiyomizu-Gojo Station.'],
  ['How can I make a reservation?', `Please call ${store.phone} or check the reservation link on this page. Confirm current availability directly with the restaurant.`],
];

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'Restaurant',
  name: "六条河原院 讃｜京都 和食・懐石料理", alternateName: [store.romanized, store.asciiName],
  url: 'https://rokujo-kawarain-san.vercel.app/', telephone: store.phone,
  address: { '@type': 'PostalAddress', streetAddress: '南京極町78', addressLocality: '京都市', addressRegion: '京都府', addressCountry: 'JP' },
  servesCuisine: ['日本料理', '懐石料理', '会席料理', 'Japanese cuisine', 'Kaiseki'],
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Thursday','Friday','Saturday','Sunday'], opens: '11:30', closes: '14:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Thursday','Friday','Saturday','Sunday'], opens: '18:00', closes: '21:00' },
  ],
  hasMap: store.maps, sameAs: [store.official, store.instagram],
  potentialAction: { '@type': 'ReserveAction', target: `tel:${store.phone}` },
};

function SectionTitle({ eyebrow, children }) { return <div className="section-title"><span>{eyebrow}</span><h2>{children}</h2></div>; }

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <header className="nav"><a className="brand google-store-brand" href="#top">{"六条河原院 讃｜京都 和食・懐石料理"}</a><nav><a href="#features">特徴</a><a href="#info">店舗情報</a><a href="#access">アクセス</a><a href="#faq">FAQ</a><a href="#english">English</a></nav><a className="nav-call" href={`tel:${store.phone}`}>電話する</a></header>
    <main id="top">
      <section className="hero refreshHero"><img className="refreshHeroPhoto" src="/images/refresh-hero.jpg" alt="六条河原院 讃の店舗写真" width="1179" height="984" fetchPriority="high" />
        <div className="hero-pattern" aria-hidden="true"><span>讃</span></div>
        <div className="hero-copy"><p className="kicker">KYOTO · KIYOMIZU-GOJO</p><h1 className="google-store-title">{"六条河原院 讃｜京都 和食・懐石料理"}</h1><p className="roman">Rokujō Kawara-in San</p><p className="lead">京都・高瀬川のほど近く、南京極町にある<br className="desktop" />日本料理・懐石料理の店。</p><div className="hero-actions"><a className="button primary" href={`tel:${store.phone}`}>電話で問い合わせ</a><a className="button secondary" href={store.maps} target="_blank" rel="noopener noreferrer">Googleマップ</a></div><p className="micro">ご予約・営業状況は来店前に店舗へご確認ください</p></div>
      </section>

      <section className="intro wrap" id="features"><SectionTitle eyebrow="ABOUT">六条河原院 讃について</SectionTitle><div className="intro-grid"><p className="large-copy">季節の食材と、料理を映す器。<br />京都・清水五条で味わう日本料理。</p><div><p>六条河原院 讃（ろくじょうかわらいん さん）は、京都市下京区南京極町にある日本料理、懐石・会席料理の店です。高瀬川に近い町家の空間で、季節の食材を取り入れた料理と、骨董から現代作家の器までを用いたしつらえが紹介されています。</p><p>京阪・清水五条駅から徒歩圏内。昼と夜の営業が案内されており、予約は電話または予約サイトから確認できます。</p></div></div><div className="feature-list"><article><b>01</b><h3>日本料理・懐石</h3><p>季節の食材を取り入れた日本料理、懐石・会席料理。</p></article><article><b>02</b><h3>器としつらえ</h3><p>骨董や現代作家の器とともに楽しむ料理の時間。</p></article><article><b>03</b><h3>京都・清水五条</h3><p>高瀬川に近い南京極町、清水五条駅から徒歩圏内。</p></article></div></section><figure className="refreshPhotoBand"><img src="/images/refresh-detail.jpg" alt="六条河原院 讃の料理・店内写真" width="1179" height="1225" loading="lazy" /><figcaption>{"六条河原院 讃｜京都 和食・懐石料理"}</figcaption></figure>

      <section className="dark" id="info"><div className="wrap"><SectionTitle eyebrow="INFORMATION">店舗基本情報</SectionTitle><div className="info-grid"><dl><div><dt>店舗名</dt><dd>{"六条河原院 讃｜京都 和食・懐石料理"}</dd></div><div><dt>英語・ローマ字表記</dt><dd>{store.romanized}<br />{store.asciiName}</dd></div><div><dt>業態</dt><dd>日本料理・懐石料理・会席料理</dd></div><div><dt>住所</dt><dd>{store.address}</dd></div><div><dt>電話番号</dt><dd><a href={`tel:${store.phone}`}>{store.phone}</a></dd></div></dl><dl><div><dt>営業時間</dt><dd>{store.hours.map(x=><span key={x}>{x}<br /></span>)}</dd></div><div><dt>定休日</dt><dd>{store.closed}</dd></div><div><dt>最寄り駅</dt><dd>京阪本線 清水五条駅</dd></div><div><dt>予約</dt><dd>予約可（電話・予約サイト）</dd></div><div><dt>公式サイト</dt><dd><a href={store.official} target="_blank" rel="noopener noreferrer">san.shintaro.me</a></dd></div></dl></div><p className="notice">営業時間・定休日・料理内容は変更される場合があります。最新情報は店舗へ直接ご確認ください。</p></div></section>

      <section className="wrap menu"><SectionTitle eyebrow="CUISINE">料理について</SectionTitle><div className="menu-card"><div><p className="kicker">JAPANESE CUISINE</p><h3>季節を映す、和食と懐石</h3></div><p>日本料理の昼席・夜席が案内されています。掲載情報では季節の食材、炭火を使った料理、手打ち蕎麦、冬季の間人蟹などが紹介されています。仕入れや季節によって内容が変わるため、当日の料理や料金、アレルギーへの対応は予約時に店舗へお問い合わせください。</p></div></section>

      <section className="access" id="access"><div className="wrap access-grid"><div><SectionTitle eyebrow="ACCESS">アクセス</SectionTitle><h3>{store.address}</h3><p>京阪本線「清水五条駅」から徒歩圏内。七条駅、京都市営地下鉄烏丸線「五条駅」からも周辺エリアへアクセスできます。</p><div className="stack"><a className="button primary" href={store.maps} target="_blank" rel="noopener noreferrer">Googleマップで経路を見る</a><a href={`tel:${store.phone}`}>{store.phone}</a></div></div><div className="map-art" aria-label="清水五条と高瀬川周辺の案内図"><span className="river">高瀬川</span><span className="station">清水五条駅</span><strong>六条河原院<br />讃</strong><i /></div></div></section>

      <section className="wrap links"><SectionTitle eyebrow="LINKS">店舗に関係するサイト</SectionTitle><p className="section-note">店舗公式サイト・公式SNSと、予約・店舗情報を確認できる外部サイトです。</p><div className="link-grid">{relatedLinks.map(([label,url,type])=><a href={url} key={label} target={url.startsWith('http')?'_blank':undefined} rel="noopener noreferrer"><span>{type}</span><b>{label}</b><i>↗</i></a>)}</div></section>

      <section className="english" id="english"><div className="wrap"><SectionTitle eyebrow="ENGLISH GUIDE">Visitor information</SectionTitle><div className="english-grid"><div><h3>{store.romanized}</h3><p>Rokujo Kawara-in San is a Japanese and kaiseki restaurant in Minamikyogokucho, Shimogyo Ward, Kyoto. The restaurant is within walking distance of Kiyomizu-Gojo Station and is introduced for seasonal Japanese cuisine served with a considered selection of antique and contemporary tableware.</p><p>Please contact the restaurant directly to confirm current hours, menu details and reservation availability.</p></div><dl><div><dt>Area</dt><dd>Kyoto · Kiyomizu-Gojo · Shimogyo Ward</dd></div><div><dt>Cuisine</dt><dd>Japanese cuisine · Kaiseki</dd></div><div><dt>Address</dt><dd>78 Minamikyogokucho, Shimogyo Ward, Kyoto, Japan</dd></div><div><dt>Hours</dt><dd>11:30–14:00 / 18:00–21:00</dd></div><div><dt>Closed</dt><dd>Wednesday</dd></div><div><dt>Reservations</dt><dd>By phone or reservation website</dd></div></dl></div></div></section>

      <section className="faq wrap" id="faq"><SectionTitle eyebrow="FAQ">よくある質問</SectionTitle><div>{faqs.map(([q,a],i)=><details key={q} open={i===0}><summary>{q}<span>＋</span></summary><p>{a}</p></details>)}</div></section>

      <section className="keywords wrap"><SectionTitle eyebrow="SEARCH GUIDE">関連する検索語句</SectionTitle><p className="section-note">店舗名、京都・清水五条・下京区などのエリア、料理ジャンル、予約・アクセス情報を探す際の表現を整理しています。</p><details><summary>日本語の関連語句 200件を表示</summary><div className="chips">{jaKeywords.map(x=><span key={x}>{x}</span>)}</div></details><details><summary>English search phrases — 200</summary><div className="chips">{enKeywords.map(x=><span key={x}>{x}</span>)}</div></details></section>
    <section className="refreshClosing"><p>{"六条河原院 讃｜京都 和食・懐石料理"}</p><h2>ご来店の前に。</h2><div><a href="https://san.shintaro.me/index.html">店舗のご案内</a><a href="tel:075-341-7339">電話する</a></div></section></main>
    <footer><div className="wrap footer-grid"><div><p className="footer-brand google-store-brand">{"六条河原院 讃｜京都 和食・懐石料理"}</p><p>{store.romanized}</p></div><div><p>{store.address}</p><a href={`tel:${store.phone}`}>{store.phone}</a></div><div><a href={store.official}>公式サイト</a><a href={store.instagram}>Instagram</a><a href={store.maps}>Googleマップ</a></div></div><p className="copyright">© {new Date().getFullYear()} 六条河原院 讃 information page</p></footer>
  </>;
}
