import { memo } from 'react';
import Link from 'next/link';
import { NavLinks } from '@utils/content/links';
import { motion } from 'motion/react';
import styles from '@app/shared/components/navigation/navbar-actions/components/NavbarButtons.module.css';

const NavLinksMapped = memo(() => {
  return (
    <>
      {
        NavLinks.map(({ link, text }) => (
        <Link key={text} href={link}>

          <motion.button
            className={styles.button}
            initial={false}
            whileHover={{ scale: 1 }}
            whileTap={{ scale: 0.8 }}
            animate={{
              animationDuration: '250ms'
            }}
            key={text}
          >
            {text}
          </motion.button>
        </Link>
      ))}
    </>
  );
});
NavLinksMapped.displayName = 'NavLinksMapped';
export { NavLinksMapped };