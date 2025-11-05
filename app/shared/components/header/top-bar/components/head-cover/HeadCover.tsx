import { styles } from '@app/shared/components/header/top-bar/components/head-cover/styles';
import SVGCover from '@app/shared/components/header/top-bar/components/head-cover/SVG/SVGCover';
import { MenuRightHeadCover } from '@app/shared/components/navigation/header-actions/components/MenuRightHeadCover';
import { MenuHeaderNavLinksProps } from '@interfaces/interfaces';
import { FaCartShopping, FaHouse, FaUser } from 'react-icons/fa6';
import { Container } from '@mantine/core';


export const RedirectionMenuHeaderLinks: MenuHeaderNavLinksProps[] = [
  {
    id: 3,
    text: 'Home',
    icon: <FaHouse/>,
    link: '/'
  },
  {
    id: 1,
    text: 'Shop',
    icon: <FaCartShopping />,
    link: '/shop'
  },
  {
    id: 2,
    text: 'Profile',
    icon: <FaUser/>,
    link: '/user-profile'
  }
];

export const HeadCover = () => {
  return (
    <Container
      fluid
      visibleFrom='sm'
      styles={styles}
      pos='relative'
    >
      <SVGCover />
      <MenuRightHeadCover items={RedirectionMenuHeaderLinks}/>
    </Container>
  );
};
