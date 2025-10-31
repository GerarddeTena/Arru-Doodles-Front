import { memo } from 'react';
import Image from 'next/image';
import { LanguagesProps } from '@interfaces/interfaces';

type Props = LanguagesProps;
const LanguageImageRender = memo(({ id, flag }: Props) => {
  return (
    <Image
      src={flag}
      alt={id}
      width={25}
      height={15}
      style={{ borderRadius: '15%', outline: '2px solid black' }}
    />
  );
});

LanguageImageRender.displayName = 'LanguageImageRender';
export default LanguageImageRender;
