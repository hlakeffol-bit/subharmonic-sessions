import teamHoldenDuck from '../assets/team-holden-duck.webp';
import teamSeton from '../assets/team-seton.webp';
import teamZach from '../assets/team-zach.webp';
import teamZoe from '../assets/team-zoe.webp';

export interface FounderEntry {
  name: string;
  companyRole: string;
  seriesRole: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  photoAlt: string;
  objectPosition?: string;
}

export const teamPageCopy = {
  eyebrow: 'MEET THE TEAM // LAFAYETTE, LA',
  heading: 'Meet the Team',
  intro:
    'The crew behind the rig, the logistics, and the room—bringing Sub Harmonic Sessions to life every single session.',
};

export const foundersHighlight = {
  id: 'holden-duck',
  tag: 'Founders',
  heading: 'Holden & Duck',
  photo: teamHoldenDuck,
  photoAlt: 'Holden and Duck, founders of Sub Harmonic Sessions',
  founders: [
    {
      name: 'Holden',
      companyRole: 'Owner of Little Sounds',
      seriesRole: 'Founder of Sub Harmonic Sessions',
    },
    {
      name: 'Duck',
      companyRole: 'Owner of Duck n Moose',
      seriesRole: 'Co-Founder of Sub Harmonic Sessions',
    },
  ] as FounderEntry[],
};

export const teamMembers: TeamMember[] = [
  {
    id: 'zoe',
    name: 'Zoe',
    role: 'Everything & Ongoing Production',
    bio: 'Does everything, and any title given would be limiting the scope of her help in the ongoing production of Sub Harmonic Sessions.',
    photo: teamZoe,
    photoAlt: 'Zoe — Sub Harmonic Sessions production team',
    objectPosition: 'center 22%',
  },
  {
    id: 'seton',
    name: 'Seton',
    role: 'Lead Technician & Mr. Fixit',
    bio: 'He’s the guy that’s speeding to the hardware store to make sure the show goes on.',
    photo: teamSeton,
    photoAlt: 'Seton — Lead Technician and Mr. Fixit for Sub Harmonic Sessions',
    objectPosition: 'center 32%',
  },
  {
    id: 'zach',
    name: 'Zach',
    role: 'Artist Hospitality & Everything Else',
    bio: 'Artist hospitality and everything else too.',
    photo: teamZach,
    photoAlt: 'Zach — Artist Hospitality for Sub Harmonic Sessions',
    objectPosition: 'center 15%',
  },
];
