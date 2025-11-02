import CardImages from '@app/shared/components/cards/home/SuggestionCardsMap';
import { suggestionCards } from '@utils/management-methods/cloudinary-linking-methods';
import { Carousel } from '@mantine/carousel';
import { Container, Text } from '@mantine/core';


export default function CarouselHomeBuilder({ title }: { title: string }) {
  return (
    <Container
      fluid
      about="carousel"

    >
      <Text
        size="3rem"
        fw="bold"
        ff="monospace"
        aria-brailleroledescription="title of each section of the carousel card"
      >
        {title}
      </Text>
      <Carousel
        emblaOptions={{
          loop: true,
          dragFree: true,
          align: 'start',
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
