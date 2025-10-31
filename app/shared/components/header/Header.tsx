import { memo } from 'react';
import Navbar from '@app/shared/components/header/navbar/Navbar';
import { HeadCover } from '@app/shared/components/header/top-bar/components/head-cover/HeadCover';
import SVGCover from '@app/shared/components/header/top-bar/components/head-cover/SVG/SVGCover';
import { LinkActionsNavbar } from '@app/shared/components/navigation/navbar-actions/components/NavbarActionComponents';
import { Box, Drawer, Flex, MantineProvider } from '@mantine/core';
import { TopBar } from '@/app/shared/components/header/top-bar/TopBar';
import { languagesFlags } from '@/utils/content/languages';
import { retroTheme } from '@/utils/theming-mantine/theme';
import styles from './Header.module.css';
import { VerticalNavProps } from '@interfaces/interfaces';


const Header = memo(() => {
  return (
    <MantineProvider theme={retroTheme}>
      <TopBar items={languagesFlags} />
      <HeadCover />
      <Navbar />
    </MantineProvider>
  );
});
Header.displayName = 'Header';


const VerticalNav = memo(({opened, close}: VerticalNavProps) => {
   return (
      <>
        <Drawer opened={opened} onClose={close} w='33.3%'>
          <Box
            bg="url(https://res.cloudinary.com/dv5z7i1ty/image/upload/v1761062255/background_tile_bzbwz1.png)"
            flex={{ base: 1, md: 0, lg: 0, xl: 0, '2xl': 0, justify: 'center', align: 'flex-end' }}
          >
            <SVGCover />
          </Box>
          <Flex className={styles.sideBar}>
            <LinkActionsNavbar />
          </Flex>
        </Drawer>
      </>
    );
});

VerticalNav.displayName = 'VerticalNav';
export { Header, VerticalNav };
