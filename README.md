# SentraAI Marketing Site

SentraAI için Türkçe ve İngilizce içerik sunan, tek sayfalık bir pazarlama sitesi. Site; watchlist, mağaza güvenliği çözümleri ve platformun çalışma akışını tanıtır.

## Gereksinimler

- Node.js (Next.js 16 tarafından desteklenen bir sürüm)
- npm

## Yerelde çalıştırma

```bash
npm install
npm run dev
```

Geliştirme sunucusu [http://localhost:3000](http://localhost:3000) adresinde açılır.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusunu başlatır. |
| `npm run build` | Üretim derlemesini oluşturur. |
| `npm run start` | Üretim sunucusunu başlatır. |
| `npm run lint` | ESLint kontrollerini çalıştırır. |

## Proje yapısı

- `app/page.tsx`: Ana sayfa ve istemci tarafındaki dil değiştirme davranışı.
- `app/page-content.ts`: Sayfa içeriği ve Türkçe/İngilizce metinler.
- `app/globals.css`: Sayfanın stilleri.
- `app/layout.tsx`: Uygulama düzeni ve SEO/sosyal paylaşım metaverileri.
- `public/`: Logo gibi statik varlıklar.

Ana sayfa varsayılan olarak İngilizce açılır; üst menüdeki dil kontrolü Türkçe ve İngilizce arasında geçiş yapar.
