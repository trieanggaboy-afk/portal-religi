export default async function handler(req, res) {
  try {
    // Kata kunci khusus Pendidikan & Sosial (Indonesia)
    const query = encodeURIComponent(
      '(pendidikan OR beasiswa OR sekolah OR literasi OR sosial OR relawan OR kemanusiaan OR "bakti sosial") -kriminal -politik -pilkada'
    );
    const rssUrl = `https://news.google.com/rss/search?q=${query}&hl=id&gl=ID&ceid=ID:id`;

    const response = await fetch(rssUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const xml = await response.text();

    // Parse XML RSS sederhana tanpa library tambahan
    const items = [];
    const itemMatches = xml.match(/<item>([\s\S]*?)<\/item>/g) || [];

    for (const raw of itemMatches.slice(0, 12)) {
      const getTag = (tag) => {
        const m = raw.match(new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>|<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`));
        return m ? (m[1] || m[2] || '').trim() : '';
      };

      const titleFull = getTag('title');
      const link = getTag('link');
      const pubDate = getTag('pubDate');
      const sourceMatch = raw.match(/<source[^>]*>([^<]+)<\/source>/);
      const source = sourceMatch ? sourceMatch[1].trim() : 'Media Nasional';

      // Pisahkan nama media dari judul jika ada
      const title = titleFull.replace(/\s*-\s*[^-]+$/, '').trim() || titleFull;

      if (title && link) {
        items.push({
          title,
          link,
          source,
          pubDate
        });
      }
    }

    // Cache selama 15 menit agar cepat & hemat resource Vercel
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate');
    res.status(200).json({ items });
  } catch (err) {
    res.status(500).json({ error: 'Gagal memuat feed berita otomatis', items: [] });
  }
}
