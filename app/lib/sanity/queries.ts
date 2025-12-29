// GROQ queries for Sanity CMS

export const postFields = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  "author": author->{name, "slug": slug.current, image},
  "mainImage": mainImage.asset->,
  "imageUrl": mainImage.asset->url,
  "category": category->{title, "slug": slug.current, icon, color},
  "categoryName": category->title,
  location,
  publishedAt,
  readTime,
  featured,
  status,
  "body": body[],
  "seo": seo{
    metaDescription,
    keywords
  }
`

export const categoryFields = `
  _id,
  title,
  "slug": slug.current,
  description,
  icon,
  color,
  "image": image.asset->,
  highlights
`

export const destinationFields = `
  _id,
  name,
  "slug": slug.current,
  description,
  region,
  "image": image.asset->,
  coordinates,
  "relatedPosts": relatedPosts[]->{_id, title, "slug": slug.current}
`

export const travelTipFields = `
  _id,
  category,
  "slug": slug.current,
  items,
  icon,
  order
`

// Post Queries
export const allPostsQuery = `*[_type == "post" && status == "published"] | order(publishedAt desc) {
  ${postFields}
}`

export const featuredPostsQuery = `*[_type == "post" && status == "published" && featured == true] | order(publishedAt desc) [0...$limit] {
  ${postFields}
}`

export const postBySlugQuery = `*[_type == "post" && slug.current == $slug && status == "published"][0] {
  ${postFields}
}`

export const postByIdQuery = `*[_type == "post" && _id == $id && status == "published"][0] {
  ${postFields}
}`

export const postsByCategoryQuery = `*[_type == "post" && status == "published" && category->slug.current == $categorySlug] | order(publishedAt desc) {
  ${postFields}
}`

export const relatedPostsQuery = `*[_type == "post" && status == "published" && _id != $postId && category->slug.current == $categorySlug] | order(publishedAt desc) [0...$limit] {
  ${postFields}
}`

export const searchPostsQuery = `*[_type == "post" && status == "published" && (title match $query || excerpt match $query)] | order(publishedAt desc) {
  ${postFields}
}`

// Category Queries
export const allCategoriesQuery = `*[_type == "category"] | order(title asc) {
  ${categoryFields},
  "count": count(*[_type == "post" && references(^._id) && status == "published"])
}`

export const categoryBySlugQuery = `*[_type == "category" && slug.current == $slug][0] {
  ${categoryFields},
  "count": count(*[_type == "post" && references(^._id) && status == "published"])
}`

// Destination Queries
export const allDestinationsQuery = `*[_type == "destination"] | order(region asc, name asc) {
  ${destinationFields}
}`

export const destinationsByRegionQuery = `*[_type == "destination" && region == $region] | order(name asc) {
  ${destinationFields}
}`

// Travel Tip Queries
export const allTravelTipsQuery = `*[_type == "travelTip"] | order(order asc) {
  ${travelTipFields}
}`

// Settings Query
export const settingsQuery = `*[_type == "settings"][0] {
  siteName,
  siteDescription,
  "logo": logo.asset->,
  socialLinks,
  contactEmail,
  newsletterText
}`

