export const BUSINESS = {
  name: 'Dana Dean Roofing Company',
  phone: '(919) 986-7686',
  phoneTel: '+19199867686',
  email: 'danadeanroofing@gmail.com',
  address: '3605 Trawick Cir',
  city: 'Raleigh',
  state: 'NC',
  zip: '27604',
  url: 'https://www.danadeancoroofing.com',
  founded: '1990',
  lat: 35.8021,
  lng: -78.6096,
};

export function buildTitle(pageTitle: string): string {
  return `${pageTitle} | Dana Dean Roofing Company`;
}

export function buildMeta(
  title: string,
  description: string,
  url: string,
  imageUrl?: string
) {
  return {
    title,
    description,
    canonical: url,
    'og:title': title,
    'og:description': description,
    'og:url': url,
    'og:image': imageUrl ?? `${BUSINESS.url}/og-default.jpg`,
    'og:type': 'website',
  };
}
