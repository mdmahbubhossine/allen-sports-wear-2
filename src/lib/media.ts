import type { SportName } from './domain';

export const BRAND_MEDIA = {
  heroAction: '/src/assets/images/hero_basketball_action_1795717089165.jpg',
  teamHuddle: '/src/assets/images/team_customers_huddle_1795717089345.jpg',
  sampleJersey: '/src/assets/images/sample_baseball_jersey_1795717089391.jpg',
  revealBox: '/src/assets/images/reveal_team_unboxing_1795718091001.jpg',
} as const;

export const SPORT_IMAGES: Record<SportName, string> = {
  Basketball: '/src/assets/images/athlete_basketball_portrait_1795718091253.jpg',
  Soccer: '/src/assets/images/athlete_soccer_portrait_1795718091436.jpg',
  Football: '/src/assets/images/athlete_football_portrait_1795718091925.jpg',
  Volleyball: '/src/assets/images/athlete_volleyball_portrait_1795718092545.jpg',
  Softball: '/src/assets/images/athlete_softball_portrait_1795718093034.jpg',
  Baseball: '/src/assets/images/athlete_baseball_portrait_1795718094112.jpg',
  Cheerleading: '/src/assets/images/athlete_cheer_portrait_1795718093087.jpg',
  'Flag Football': '/src/assets/images/athlete_flag_portrait_1795718094806.jpg',
};

export const SPORT_TAGLINES: Record<SportName, string> = {
  Basketball: 'Reversibles, shooting shirts',
  Soccer: 'Home, away, keeper',
  Football: 'Game, practice, fan gear',
  Volleyball: 'Jersey, spandex',
  Softball: 'Fastpitch, full kit',
  Baseball: 'Full kit, pinstripe',
  Cheerleading: 'Shell, skirt',
  'Flag Football': 'Jersey, flags',
};
