'use client';

import { useRef, useState } from 'react';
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
import { PathProps } from '@interfaces/interfaces';
import { NavLinks } from '@utils/content/links';
import { stagger, Variants } from 'motion/react';
import * as motion from 'motion/react-client';
import styles from '@app/shared/components/navigation/navbar-actions/components/NavbarButtons.module.css';


const itemVariants = {
  open: {
    y: 0,
    opacity: 1,
    transition: { y: { stiffness: 1000, velocity: -100 } },
  },
  closed: {
    y: 50,
    opacity: 0,
    transition: { y: { stiffness: 1000 } },
  },
};

const navVariants = {
  open: {
    transition: { delayChildren: stagger(0.07, { startDelay: 0.2 }) },
  },
  closed: {
    transition: { delayChildren: stagger(0.05, { from: 'last' }) },
  },
};

const sidebarVariants: Variants = {
  open: (height = 1000) => ({
    clipPath: `circle(${height * 2 + 200}px at 40px 40px)`,
    transition: { type: 'spring', stiffness: 20, restDelta: 2 },
  }),
  closed: {
    clipPath: 'circle(30px at 40px 40px)',
    transition: { type: 'spring', stiffness: 400, damping: 40 },
  },
};

const MenuItems = () => {
  return (
    <motion.li
      variants={itemVariants}
      whileHover={{ scale: 1 }}
      whileTap={{ scale: 0.8 }}
      style={listItem}
    >
      {NavLinks.map(({ link, text }) => (
        <Link key={text} href={link}>
          <motion.button className={styles.button}>{text}</motion.button>
        </Link>
      ))}
    </motion.li>
  );
};

const NavigationMenu = () => {
  return (
    <motion.ul variants={navVariants} style={list}>
      <MenuItems />
    </motion.ul>
  );
};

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
  // eslint-disable-next-line react/button-has-type
  <button style={toggleContainer} onClick={toggle}>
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
  </button>
);

export const Sidebar = () => {
  const [open, setOpen] = useState<boolean>(false);
  const containerRef = useRef(null);
  const { height } = useDimensions(containerRef);
  return (
    <div>
      <motion.div style={container}>
        <motion.nav
          initial={false}
          animate={open ? 'open' : 'closed'}
          custom={height}
          ref={containerRef}
          style={nav}
        >
          <motion.div variants={sidebarVariants} style={background} />
          <NavigationMenu />
          <MenuToggle toggle={() => setOpen(!open)} />
        </motion.nav>
      </motion.div>
    </div>
  );
};
