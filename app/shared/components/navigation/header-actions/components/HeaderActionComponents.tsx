'use client';

import { memo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  background,
  container,
  list,
  listItem,
  nav,
  toggleContainer,
  useDimensions,
} from '@app/shared/components/navigation/header-actions/components/styles-motion';
import {
  itemVariants,
  navVariants,
  sidebarVariants,
} from '@app/shared/components/navigation/header-actions/components/variants-motion';
import { PathProps } from '@interfaces/interfaces';
import { NavLinks } from '@utils/content/links';
import * as motion from 'motion/react-client';
import { Button, Container } from '@mantine/core';
import styles from '@app/shared/components/navigation/navbar-actions/components/NavbarButtons.module.css';

const MenuItems = memo(() => {
  return (
    <>
      {NavLinks.map(({ link, text }) => (
        <motion.li
          variants={itemVariants}
          whileHover={{ scale: 1 }}
          whileTap={{ scale: 0.8 }}
          style={listItem}
          key={text}
        >
          <Link href={link}>
            <motion.button className={styles.button}>{text}</motion.button>
          </Link>
        </motion.li>
      ))}
    </>
  );
});

const NavigationMenu = memo(() => {
  return (
    <motion.ul variants={navVariants} style={list}>
      <MenuItems />
    </motion.ul>
  );
});

const Path = (props: PathProps) => (
  <motion.path
    fill="transparent"
    strokeWidth="3"
    stroke="hsl(0, 0%, 18%)"
    strokeLinecap="round"
    {...props}
  />
);

const MenuToggle = ({ toggle }: { toggle: () => void }) => (
  <Button hiddenFrom="sm" style={toggleContainer} onClick={toggle}>
    <svg width="23" height="23" viewBox="0 0 23 23">
      <Path
        variants={{
          closed: { d: 'M 2 2.5 L 20 2.5' },
          open: { d: 'M 3 16.5 L 17 2.5' },
        }}
      />
      <Path
        d="M 2 9.423 L 20 9.423"
        variants={{
          closed: { opacity: 1 },
          open: { opacity: 0 },
        }}
        transition={{ duration: 0.1 }}
      />
      <Path
        variants={{
          closed: { d: 'M 2 16.346 L 20 16.346' },
          open: { d: 'M 3 2.5 L 17 16.346' },
        }}
      />
    </svg>
  </Button>
);

export const Sidebar = memo(() => {
  const [open, setOpen] = useState<boolean>(false);
  const containerRef = useRef(null);
  const { height } = useDimensions(containerRef);
  return (
    <div style={container}>
      <motion.div>
        <motion.nav
          initial={false}
          animate={open ? 'open' : 'closed'}
          custom={height}
          ref={containerRef}
          style={nav}
        >
          <Container hiddenFrom="sm">
            <motion.div variants={sidebarVariants} style={background} />
          </Container>
          <NavigationMenu />
          <MenuToggle toggle={() => setOpen(!open)} />
        </motion.nav>
      </motion.div>
    </div>
  );
});
