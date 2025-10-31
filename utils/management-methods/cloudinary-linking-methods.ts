import {
  CloudinaryCardsProps,
  CloudinaryLinkBuilderProps,
  CloudinaryLinkProps,
} from '@interfaces/interfaces';

export const  suggestionCards: CloudinaryLinkProps[] = [
  { idNum: 'v1761062254', id: 'mokup_agenda_26-27_wpbd8c' },
  { idNum: 'v1761678182', id: 'stickers_llnn6y' },
  { idNum: 'v1761678207', id: 'T_N_halloween_1_irnk8y' },
  { idNum: 'v1761062254', id: 'Calendar_c9cq0k' },
  { idNum: 'v1761678200', id: 'campin1_bmnabh' },
  { idNum: 'v1760545259', id: 'Screenshot_2025-10-15_181902_r4fusr'}
]
export const cardLinks :CloudinaryCardsProps[] = [
  {
    shopCards: [
      { idNum: 'v123456789', id: 'Maig_n8qb2y' },
      { idNum: 'v1761062254', id: 'mokup_agenda_26-27_wpbd8c.jpg' },
      { idNum: 'v1761062254', id: 'Calendar_c9cq0k.jpg' },
      { idNum: 'v1761678207', id: 'T_N_halloween_1_irnk8y.jpg' },
    ],
    comicCards: [
      { idNum: 'v1761678200', id: 'campin1_bmnabh.jpg' },
      { idNum: 'v1761062243', id: 'camping_fire_z9vtah.jpg' },
      { idNum: 'v1761678182', id: 'stickers_llnn6y.png' },
      { idNum: 'v1761678216', id: 'michis_halloween_jqnkps.jpg' },
    ]
  },

];

export const CloudinaryLinkBuilder: CloudinaryLinkBuilderProps<CloudinaryLinkProps, string> = ({
  id,
  idNum,
}) => `https://res.cloudinary.com/dv5z7i1ty/image/upload/${idNum}/${id}.png`;


