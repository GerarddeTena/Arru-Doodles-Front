import CarouselHomeBuilder from '@app/shared/components/cards/home/CarouselHomeBuilder';
import { Flex } from '@mantine/core';


const CarouselHomeComponent = () => {
  return (
    <div style={ { width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

      <Flex
        w="65%"
        direction="row"
        wrap='wrap'
        justify="space-evenly"
        align="center"
        aria-label="Carousel"
      >
        <CarouselHomeBuilder title="Shop" />
        <CarouselHomeBuilder title="Comics" />
        <CarouselHomeBuilder title="Sales" />
      </Flex>

    </div>
  );
};
export { CarouselHomeComponent };
