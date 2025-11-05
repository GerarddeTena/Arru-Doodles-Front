'use client';

import { memo, MouseEventHandler, ReactNode } from 'react';
import Navbar from '@app/shared/components/header/navbar/Navbar';
import { HeadCover } from '@app/shared/components/header/top-bar/components/head-cover/HeadCover';
import SVGCover from '@app/shared/components/header/top-bar/components/head-cover/SVG/SVGCover';
import { TopBar } from '@app/shared/components/header/top-bar/TopBar';
import { LinkActionsNavbar } from '@app/shared/components/navigation/navbar-actions/components/NavbarActionComponents';
import { NavLinksType, VerticalNavProps } from '@interfaces/interfaces';
import { IconAntennaBars1 } from '@tabler/icons-react';
import { languagesFlags } from '@utils/content/languages';
import { Box, Button, Drawer, Flex, NavLink } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import styles from '../Header.module.css';

const HeaderBuilderComponent = memo(() => {
  return (
    <header className={styles.header}>
      <TopBar items={languagesFlags} />
      <HeadCover />
      <Navbar />
    </header>
  );
});
HeaderBuilderComponent.displayName = 'HeaderBuilderComponent';
export { HeaderBuilderComponent };

const VerticalNav = memo(({ opened, close }: VerticalNavProps) => {
  return (
    <section>
      <Drawer className={styles.sideBar} opened={opened} onClose={close}>
        <Box className={styles.coverSideBar}>
          <SVGCover />
        </Box>
        <Flex className={styles.sideBarActions}>
          <LinkActionsNavbar />
        </Flex>
      </Drawer>
    </section>
  );
});
VerticalNav.displayName = 'VerticalNav';

const NavigationComponent = memo(() => {
  const [opened, { open, close }] = useDisclosure(false);
  return (
    <>
      <Button onClick={open} hiddenFrom="sm">
        <IconAntennaBars1 />
      </Button>
      <Flex justify="flex-end" direction="column" visibleFrom="sm">
        <VerticalNav close={close} opened={opened} />
      </Flex>
    </>
  );
});
NavigationComponent.displayName = 'NavigationComponent';
export { NavigationComponent };

const NavLinkHeadCoverComponent = (
  item: NavLinksType<ReactNode>,
  active: number,
  setActive: MouseEventHandler<HTMLButtonElement>,
  index: number
) => {
  return (
    <NavLink
      leftSection={item.text}
      rightSection={<i>{item.icon}</i>}
      href={item.link}
      active={active === index}
      onClick={setActive}
    />
  );
};
export { NavLinkHeadCoverComponent };
