import { memo } from 'react';
import Image from 'next/image';
import { CloudinaryLinkProps } from '@interfaces/interfaces';
import { caveat, nunito } from "@utils/fonts";
import { CloudinaryLinkBuilder } from '@utils/management-methods/cloudinary-linking-methods';
import { Button, Card, CardSection, Text } from '@mantine/core';
import styles from './CardSlideStyles.module.css';


const CardImages = ({ id, idNum, cardName }: CloudinaryLinkProps) => {
  return (
    <Card withBorder className={styles.carouselSlide} >
      <CardSection className={styles.carouselSlideCardImage}>
        <Image
          style={{ borderRadius: '10px', backdropFilter: `blur(50%)`, outline: '1.5px solid #000'}}
          src={CloudinaryLinkBuilder({id, idNum, cardName})}
          alt={id}
          width={250}
          height={250}
          sizes="(max-width: 520px) 100vw, 30vw)"
          priority
        />
      </CardSection>
      <CardSection mt="md" mb="xs" className={`${styles.carouselSlideCardDescription}
       ${caveat.className}`}
      >
        <Text fw={500} size="2rem" my={25} >{cardName}</Text>
        <Button size='md' mb='sm' color="pink" variant="default" className={nunito.className}>
          Shop Now !
        </Button>
      </CardSection>
    </Card>
  );
};

export default memo(CardImages);
