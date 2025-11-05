import { caveat, nunito } from '@utils/fonts';
import { Group, Title } from '@mantine/core';
import styles from './Title.module.css';


export const TitleHome = () => (
  <Group className={styles.titleContainer}>
    <Title  className={`${nunito.className} ${styles.shadow}`} size={100} >
      Home
    </Title>
    <Title className={`${caveat.className} ${styles.stroke}`} size={40}>
      Suggestions
    </Title>
  </Group>
);
