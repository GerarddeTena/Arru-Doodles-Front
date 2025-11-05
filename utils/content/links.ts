;
// @ts-ignore
import Arru_Bag from '@public/ARRU DOODLES WEB (2).png';
// @ts-ignore
import Arru_Cup from '@public/ARRU DOODLES WEB (3).png';
// @ts-ignore
import Arru_Cover from '@public/Arru_Cover.svg';
import { LocalLinkProps, NavLinksType } from '@utils/interfaces/interfaces';
import { FaCartShopping, FaHouse, FaUser } from 'react-icons/fa6';


const ARRU_BAG_ID = 1234321;
const ARRU_COVER_ID = 1234322;
const ARRU_CUP_ID = 1234323;

export const NavLinks: NavLinksType<void>[] = [
  { text: 'Home', link: '/' },
  { text: 'About', link: '/about' },
  { text: 'Contact', link: '/contact' },
  { text: 'Comics', link: '/comics' },
  { text: 'News', link: '/news' },
];

export const DrawerNavLinks: NavLinksType<void>[] = [
  { text: 'Home', link: '/' },
  { text: 'About', link: '/about' },
  { text: 'Contact', link: '/contact' },
  { text: 'Comics', link: '/comics' },
  { text: 'News', link: '/news' },
]

// export const CloudinaryLinks = ({ idNum, id }: CloudinaryLinkProps) => {
//   return `https://res.cloudinary.com/dv5z7i1ty/image/upload/v${idNum}/${id}`;
// };
//
// export const CloudinaryArrayLinks: CloudinaryLinkProps[] = [
//   {
//     idNum: '1760545260',
//     id: 'Screenshot_2025-10-15_181920_pnvp4x.png',
//   },
//   {
//     idNum: '1760545259',
//     id: 'Screenshot_2025-10-15_181902_r4fusr.png',
//   },
//   {
//     idNum: '1760545259',
//     id: 'Screenshot_2025-10-15_181936_nwtq9m.png',
//   },
// ];

export const LocalSVGLinks: LocalLinkProps[] = [
  {
    id: ARRU_BAG_ID,
    image: Arru_Bag,
  },
  {
    id: ARRU_COVER_ID,
    image: Arru_Cover,
  },
  {
    id: ARRU_CUP_ID,
    image: Arru_Cup,
  },
];

export const RedirectionMenuHeaderLinks: NavLinksType<unknown>[] = [
  {
    id: 1,
    text: 'Shop',
    icon: FaCartShopping as unknown,
    link: '/shop'
  },
  {
    id: 2,
    text: 'Profile',
    icon: FaUser,
    link: '/user-profile'
  },
  {
    id: 3,
    text: 'Home',
    icon: FaHouse,
    link: '/'
  }
]