import { styles } from '@app/shared/components/header/top-bar/components/head-cover/styles';
import SVGCover from '@app/shared/components/header/top-bar/components/head-cover/SVG/SVGCover';
import { Container } from '@mantine/core';
import { MenuRightHeadCover } from '@app/shared/components/navigation/header-actions/components/MenuRightHeadCover';
import { RedirectionMenuHeaderLinks } from '@utils/content/links';

export const HeadCover = () => {
  return (
    <Container
      fluid
      visibleFrom='sm'
      styles={styles}
      pos='relative'
    >
      <SVGCover />
      <MenuRightHeadCover items={RedirectionMenuHeaderLinks}/>
    </Container>
  );
};
