import { memo } from 'react';
import Image from 'next/image';
import { CloudinaryLinkProps } from '@interfaces/interfaces';
import { CloudinaryLinkBuilder } from '@utils/management-methods/cloudinary-linking-methods';
import { Badge, Card, CardSection, Group, Text } from '@mantine/core';
import styles from './SwiperStyles.module.css';

const CardImages = ({ id, idNum }: CloudinaryLinkProps) => {
  return (
    <Card withBorder className={styles.swiperSlide}>
      <CardSection className={styles.swiperSlideCardImage}>
        <Image
          style={{ borderRadius: '10px', backdropFilter: `blur(50%)` }}
          src={CloudinaryLinkBuilder({ id, idNum })}
          alt={id}
          width={250}
          height={250}
          sizes="(max-width: 520px) 100vw, 30vw)"
          priority
        />
      </CardSection>
      <Group mt="md" mb="xs">
        <Text fw={500}>{id}</Text>
        <Badge color="pink" variant="filled">
          On Sale
        </Badge>
      </Group>
    </Card>
  );
};

export default memo(CardImages);
