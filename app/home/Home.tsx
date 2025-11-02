'use client';

import { memo } from 'react';
import { TitleHome } from '@app/home/components/TitleHome';
import { CarouselHomeComponent } from '@app/shared/components/cards/home/CarouselHomeComponent';
import { Header, VerticalNav } from '@app/shared/components/header/Header';
import { IconAntennaBars1 } from '@tabler/icons-react';
import {
  Button,
  Container,
  Divider,
  Flex,
  MantineProvider,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { retroTheme } from '@/utils/theming-mantine/theme';
import styles from './Home.module.css';


const Home = memo(() => {
  const [opened, { open, close }] = useDisclosure(false);
  return (
    <MantineProvider theme={retroTheme}>
      <Container fluid className={styles.homeContainer}>
        <Header />
        <Button onClick={open} hiddenFrom="sm">
          <IconAntennaBars1 />
        </Button>
        <Flex justify='flex-end' direction='column' visibleFrom="sm">
          <VerticalNav close={close} opened={opened} />
        </Flex>
          <TitleHome />
          <Divider my="md" variant="dashed" size="md" color="dark" />
        <Flex direction='column' justify='center' align='center' w='100%'>
          <CarouselHomeComponent />
          <Divider my="md" variant="dotted" size="xl" color="black" />
        </Flex>
      </Container>
    </MantineProvider>
  );
});

Home.displayName = 'Home';
export default Home;
