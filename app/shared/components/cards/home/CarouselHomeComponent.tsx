import CarouselHomeBuilder from '@app/shared/components/cards/home/CarouselHomeBuilder';
import { Divider, Flex } from '@mantine/core';


const CarouselHomeComponent = () => {
  return (
    <div style={ { width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

      <Flex
        w="65%"
        direction="row"
        wrap={'wrap'}
        justify="space-evenly"
        align="center"
        aria-label="Carousel"
        styles={{
          root: { backdropFilter: 'sepia(90%)', outline: '2px solid brown' },
        }}
      >
        <CarouselHomeBuilder title="Shop" />
        <CarouselHomeBuilder title="Comics" />
      </Flex>

    </div>
  );
};
export { CarouselHomeComponent };
