'use client';

import { memo } from 'react';
import IntroducingComponents from '@app/home/components/introducing-components/IntroducingComponents';
import { TitleHome } from '@app/home/components/title/TitleHome';
import { CarouselHomeComponent } from '@app/shared/components/cards/home/CarouselHomeComponent';
import { Container, Divider, Flex } from '@mantine/core';


const Home = memo(() => {
  return (
    <Container fluid h={{
      base: '190vh',
      sm: '180vh',
      md: '170vh',
      lg: '150vh'
    }}>
      <TitleHome />
      <Divider my="md" variant="dashed" size="md" />
      <Flex direction="column" justify="center" align="center" w="100%" h="fit-content">
        <CarouselHomeComponent />
      </Flex>
      <Divider my="md" variant="dashed" size="md" mb={15} mt={35} />
      <IntroducingComponents />
    </Container>
  );
});

Home.displayName = 'Home';
export default Home;
