export const site = {
  name: 'FileMayor',
  by: 'Chevza',
  domain: 'filemayor.com',
  url: 'https://filemayor.com',
  version: '4.3.2',
  tagline: 'Your folders, on command.',
  description:
    'FileMayor v4 — a command bar for your filesystem. Diagnose folders, plan moves, apply with rollback. Optional AI planning on Mac, Windows, and Linux.',
  npm: 'https://www.npmjs.com/package/filemayor',
  github: {
    org: 'Hrypopo',
    landing: 'https://github.com/Hrypopo/filemayor-landing',
    releases: 'https://github.com/Hrypopo/filemayor-landing/releases/latest',
  },
  author: {
    name: 'Lehlohonolo Goodwill Nchefu',
    handle: 'Chevza',
    email: 'hloninchefu@gmail.com',
  },
  /** Social profiles. Leave a URL empty ('') to hide it everywhere —
   *  the Footer and press pages render only non-empty entries. */
  socials: {
    instagram: 'https://instagram.com/filemayor',
    x: '',
    linkedin: '',
    youtube: '',
    reddit: '',
    discord: '',
    producthunt: '',
  },
  hook: 'Review proposed moves and use the local journal to undo a session.',
} as const;

export type Site = typeof site;
