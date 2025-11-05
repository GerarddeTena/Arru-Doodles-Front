'use client';

import { memo } from 'react';
import IntroducingComponents from '@app/home/components/introducing-components/IntroducingComponents';
import { TitleHome } from '@app/home/components/title/TitleHome';
import { CarouselHomeComponent } from '@app/shared/components/cards/home/CarouselHomeComponent';
import { Divider, Flex } from '@mantine/core';
import styles from './Home.module.css';

const Home = memo(() => {
  return (
    <section className={styles.homeContainer}>
      <TitleHome />
      <Divider my="md" variant="dashed" size="md" />
      <Flex direction="column" justify="center" align="center" w="100%" h="fit-content">
        <CarouselHomeComponent />
      </Flex>
      <Divider my="md" variant="dashed" size="md" mb={15} mt={35}/>
      <IntroducingComponents />
    </section>
  );
});

Home.displayName = 'Home';
export default Home;
