type NewsArticle = {
  id: string;
  title: string;
  category: string;
  publishedAt: string;
  body?: string;
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const newsPath = `${base}/news/`;

export function newsArticlePath(id: string) {
  return `${newsPath}${encodeURIComponent(id)}/`;
}

const dateFormatter = new Intl.DateTimeFormat('ja-JP', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function formatNewsDate(date: string) {
  return dateFormatter.format(new Date(date)).replaceAll('/', '.');
}

async function fetchNewsPage(limit: number, offset: number, includeBody = false) {
  const serviceDomain = import.meta.env.MICROCMS_SERVICE_DOMAIN;
  const apiKey = import.meta.env.MICROCMS_API_KEY;

  if (!serviceDomain || !apiKey) {
    throw new Error('microCMSの接続情報を .env に設定してください。');
  }

  const url = new URL(`https://${serviceDomain}.microcms.io/api/v1/news`);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('offset', String(offset));
  url.searchParams.set('orders', '-publishedAt,-createdAt');
  url.searchParams.set('fields', `id,title,category,publishedAt${includeBody ? ',body' : ''}`);

  const response = await fetch(url, { headers: { 'X-MICROCMS-API-KEY': apiKey } });
  if (!response.ok) {
    throw new Error(`microCMSのお知らせ取得に失敗しました（HTTP ${response.status}）。`);
  }

  const data: { contents: NewsArticle[]; totalCount: number } = await response.json();
  return data;
}

export async function getLatestNews(limit: number) {
  const { contents } = await fetchNewsPage(limit, 0);
  return contents;
}

export async function getAllNews(includeBody = false) {
  const articles: NewsArticle[] = [];
  const pageSize = includeBody ? 20 : 100;

  while (true) {
    const { contents, totalCount } = await fetchNewsPage(pageSize, articles.length, includeBody);
    articles.push(...contents);
    if (contents.length === 0 || articles.length >= totalCount) return articles;
  }
}
