'use client';

import { Flex } from '@mantine/core';
import {
  LinkActionsNavbar,
} from '@/app/shared/components/navigation/navbar-actions/components/NavbarActionComponents';
import {memo} from "react";
import styles from '@/app/shared/components/header/Header.module.css';

const Navbar = () => {
  return (
    <Flex className={styles.navBar} visibleFrom='sm'>
      <LinkActionsNavbar />
      {/*<SearchActionsNavbar />*/}
    </Flex>
  );
};
export default memo(Navbar);