import { styles } from '@app/shared/components/header/top-bar/components/head-cover/styles';
import SVGCover from '@app/shared/components/header/top-bar/components/head-cover/SVG/SVGCover';
import { Container } from '@mantine/core';

export const HeadCover = () => {
  return (
    <Container
      fluid
      visibleFrom='sm'
      flex={{ base: 1, md: 0, lg: 0, xl: 0, '2xl': 0, justify: 'center', align: 'center' }}
      styles={styles}
    >
      <SVGCover />
    </Container>
  );
};
