import type { SportName } from './domain';

export type AppView =
  | 'home'
  | 'shop'
  | 'sport'
  | 'design'
  | 'how-it-works'
  | 'about'
  | 'promos'
  | 'contact'
  | 'faqs'
  | 'size-charts'
  | 'the-huddle'
  | 'distributor'
  | 'privacy'
  | 'terms'
  | 'customizer'
  | 'track'
  | 'admin';

export const SPORT_SLUG_MAP: Record<SportName, string> = {
  Basketball: 'basketball',
  Football: 'football',
  Baseball: 'baseball',
  Soccer: 'soccer',
  Volleyball: 'volleyball',
  Softball: 'softball',
  Cheerleading: 'cheerleading',
  'Flag Football': 'flag-football',
};

const SLUG_SPORT_MAP: Record<string, SportName> = Object.fromEntries(
  Object.entries(SPORT_SLUG_MAP).map(([sport, slug]) => [slug, sport as SportName])
);

export function viewToPath(view: AppView, sport?: SportName): string {
  switch (view) {
    case 'home':
      return '/';
    case 'shop':
      return '/shop';
    case 'sport':
      return `/${SPORT_SLUG_MAP[sport || 'Basketball']}`;
    case 'design':
      return '/design';
    case 'how-it-works':
      return '/how-it-works';
    case 'about':
      return '/about';
    case 'promos':
      return '/promos';
    case 'contact':
      return '/contact';
    case 'faqs':
      return '/faqs';
    case 'size-charts':
      return '/size-charts';
    case 'the-huddle':
      return '/the-huddle';
    case 'distributor':
      return '/become-a-distributor';
    case 'privacy':
      return '/privacy-policy';
    case 'terms':
      return '/terms-and-conditions';
    case 'customizer':
      return '/builder';
    case 'track':
      return '/track-order';
    case 'admin':
      return '/admin';
  }
}

export function pathToRoute(pathname: string): { view: AppView; sport?: SportName } {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (clean === '/') return { view: 'home' };
  const seg = clean.slice(1);
  if (seg in SLUG_SPORT_MAP) {
    return { view: 'sport', sport: SLUG_SPORT_MAP[seg] };
  }
  switch (seg) {
    case 'shop':
      return { view: 'shop' };
    case 'design':
      return { view: 'design' };
    case 'how-it-works':
      return { view: 'how-it-works' };
    case 'about':
      return { view: 'about' };
    case 'promos':
      return { view: 'promos' };
    case 'contact':
      return { view: 'contact' };
    case 'faqs':
      return { view: 'faqs' };
    case 'size-charts':
      return { view: 'size-charts' };
    case 'the-huddle':
      return { view: 'the-huddle' };
    case 'become-a-distributor':
      return { view: 'distributor' };
    case 'privacy-policy':
      return { view: 'privacy' };
    case 'terms-and-conditions':
      return { view: 'terms' };
    case 'builder':
      return { view: 'customizer' };
    case 'track-order':
      return { view: 'track' };
    case 'admin':
      return { view: 'admin' };
    default:
      return { view: 'home' };
  }
}
