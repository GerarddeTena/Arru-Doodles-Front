import { memo } from 'react';
import AboutIntroHome from '@app/home/components/introducing-components/about-introduction/AboutIntroHome';
import { Grid, GridCol } from '@mantine/core';

const IntroducingComponents = memo(() => {
  return (
    <Grid grow gutter="sm" justify="space-around" type="container" columns={24} h={50}>
      <GridCol span={12}>
        <AboutIntroHome />
        <AboutIntroHome />
      </GridCol>
      <GridCol span={12}>
        <AboutIntroHome />
      </GridCol>
    </Grid>
  );
});
export default IntroducingComponents;