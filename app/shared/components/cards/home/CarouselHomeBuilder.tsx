import CardImages from '@app/shared/components/cards/home/SuggestionCardsMap';
import { suggestionCards } from '@utils/management-methods/cloudinary-linking-methods';
import { Swiper, SwiperSlide } from 'swiper/react';



import 'swiper/css';
import 'swiper/css/effect-cards';
import 'swiper/css/pagination';



import { Autoplay, Navigation } from 'swiper/modules';
import { Text } from '@mantine/core';



export default function CarouselHomeBuilder({ title }: { title: string }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text size="3rem" fw="bold" ff="heading" aria-brailleroledescription='title of each section of the carousel card'>
        {title}
      </Text>
      <Swiper
        modules={[Autoplay, Navigation, Autoplay]}
        style={{ width: '20rem', height: '55%' }}
        autoplay={{ delay: 2500, disableOnInteraction: false}}
        loop
        effect="slide"
        slidesPerView={1}
        centeredSlides
        centerInsufficientSlides
        grabCursor
      >
        {suggestionCards.map(({ id, idNum, cardName }) => (
          <SwiperSlide key={id} aria-description='Card suggestion slider component'>
            <CardImages id={id} idNum={idNum} cardName={cardName}/>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
