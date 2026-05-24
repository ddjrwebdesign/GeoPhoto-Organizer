const WP_API = import.meta.env.WORDPRESS_API_URL || 'http://dana-dean-roofing-cms.local/wp-json/wp/v2';

async function wpFetch(endpoint: string) {
  try {
    const response = await fetch(`${WP_API}${endpoint}`);
    if (!response.ok) throw new Error(`WordPress API error: ${response.status}`);
    return response.json();
  } catch (e) {
    console.warn(`WP fetch failed for ${endpoint}:`, e);
    return null;
  }
}

export async function getServices() {
  return (await wpFetch('/services?_embed&per_page=100')) ?? [];
}
export async function getServiceAreas() {
  return (await wpFetch('/service_areas?_embed&per_page=100')) ?? [];
}
export async function getProjects() {
  return (await wpFetch('/projects?_embed&per_page=100')) ?? [];
}
export async function getReviews() {
  return (await wpFetch('/reviews?_embed&per_page=100')) ?? [];
}
export async function getFaqs() {
  return (await wpFetch('/faqs?_embed&per_page=100')) ?? [];
}
export async function getPostBySlug(postType: string, slug: string) {
  const items = await wpFetch(`/${postType}?slug=${slug}&_embed`);
  return items?.[0] ?? null;
}
export async function getAllSlugs(postType: string) {
  const items = await wpFetch(`/${postType}?per_page=100&_fields=slug`);
  return (items ?? []).map((item: any) => item.slug);
}
