import CarouselHomeBuilder from '@app/shared/components/cards/home/CarouselHomeBuilder';
import { Container, Flex } from '@mantine/core';
import { memo } from 'react';


const CarouselHomeComponent = memo(() => {
  return (
    <Container fluid>
      <Flex
        direction="row"
        justify="center"
        align="center"
        aria-label="Carousel"
      >
        <CarouselHomeBuilder />
      </Flex>

    </Container>
  );
});
export { CarouselHomeComponent };
