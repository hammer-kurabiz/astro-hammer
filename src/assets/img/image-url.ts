const imageUrls = import.meta.glob<string>('./*/*.{avif,gif,jpeg,jpg,png,svg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function imageUrl(filename: string, folder = 'top'): string {
  const url = imageUrls[`./${folder}/${filename}`];

  if (!url) {
    throw new Error(`画像が見つかりません: src/assets/img/${folder}/${filename}`);
  }

  return url;
}
