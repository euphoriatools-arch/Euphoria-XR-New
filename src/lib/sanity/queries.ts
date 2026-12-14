const postFields = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  seoTitle,
  metaDescription,
  focusKeywords,
  publishedAt,
  cardDate,
  modifiedAt,
  readingTime,
  noIndex,
  toc,
  bodyHtml,
  body[]{
    ...,
    _type == "image" => {
      ...,
      "url": asset->url,
      alt,
      caption
    }
  },
  featuredImageUrl,
  "image": coalesce(mainImage.asset->url, featuredImageUrl),
  "imageAlt": mainImage.alt,
  "socialImage": socialImage.asset->url,
  "author": author->{ name, role, "avatar": coalesce(image.asset->url, avatarUrl) },
  "categories": categories[]->title,
  "primaryCategory": coalesce(primaryCategory->title, categories[0]->title)
`;

export const postsQuery = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {${postFields}}`;

export const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0] {${postFields}}`;
