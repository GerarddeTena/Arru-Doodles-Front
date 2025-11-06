import CardImages from '@app/shared/components/cards/home/SuggestionCardsMap';
import { suggestionCards } from '@utils/management-methods/cloudinary-linking-methods';
import { Carousel } from '@mantine/carousel';
import { Container } from '@mantine/core';


export default function CarouselHomeBuilder() {
  return (
    <Container
      fluid
      about="carousel"
    >
      <Carousel
        emblaOptions={{
          loop: true,
          dragFree: true,
          breakpoints:{
            '(max-width: 768px)': {align: 'center'},
            '(max-width: 480px)': {align: 'end' },
          },
          container: 'slider',
        }}
        slideSize="25%"
        slideGap='5rem'
        height='100%'
        withControls
      >
        {suggestionCards.map(({ id, idNum, cardName }) => (
          <Carousel.Slide key={id} aria-description="Card suggestion slider component">
            <CardImages id={id} idNum={idNum} cardName={cardName} />
          </Carousel.Slide>
        ))}
      </Carousel>
    </Container>
  );
}
