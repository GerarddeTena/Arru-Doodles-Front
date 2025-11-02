import CarouselHomeBuilder from '@app/shared/components/cards/home/CarouselHomeBuilder';
import { Container, Flex } from '@mantine/core';


const CarouselHomeComponent = () => {
  return (
    <Container fluid>
      <Flex
        direction="row"
        justify="center"
        align="center"
        aria-label="Carousel"
      >
        <CarouselHomeBuilder title='' />
      </Flex>

    </Container>
  );
};
export { CarouselHomeComponent };
