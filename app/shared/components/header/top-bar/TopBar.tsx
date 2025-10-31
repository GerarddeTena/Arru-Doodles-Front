'use client';

import { Flex } from '@mantine/core';
import LanguageBar from '@/app/shared/components/header/top-bar/components/LanguageBar';
import { LanguagesProps } from '@interfaces/interfaces';
import styles from '@/app/shared/components/header/Header.module.css';

export const TopBar = ({ items }: { items: LanguagesProps[] }) => {
  return (
    <Flex
      direction="row"
      justify="flex-end"
      mr='xl'
      align="center"
      h='2rem'
      w="100%"
      className={styles.topBar}
      visibleFrom='md'
    >
      <LanguageBar items={items} />
    </Flex>
  );
};
