import { memo } from 'react';
import { Box, Text, Title } from '@mantine/core';
import styles from '../../title/Title.module.css';

const AboutIntroHome = memo(() => (
  <Box p={15} m={5}>
    <Title className={styles.shadow} size={35}>Welcome</Title>
    <Text size='lg' w='100%' p={5} ta='justify'>
      Welcome to Arru Doodles World, where all about Nuna, Thor either your pets, could be possible.
      You set the limits of your imagination, hope that all of you enjoy our warm community!
    </Text>
  </Box>
));

AboutIntroHome.displayName = 'AboutIntroHome';
export default AboutIntroHome;