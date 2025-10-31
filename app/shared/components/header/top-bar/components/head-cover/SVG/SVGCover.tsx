import { memo } from 'react';
import Image from 'next/image';
import ArruCover from '@public/Arru_Cover.svg';

const SVGCover = memo(() => {
  return (
    <Image
      style={{ alignSelf: "center" }}
      alt='Nuna And Thor Hugging each other'
      src={ArruCover}
      width={300}
      height={200}
      preload
    />
  )
});

SVGCover.displayName = 'SVGCover';
export default SVGCover;