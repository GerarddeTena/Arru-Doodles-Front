'use client';

import { memo } from 'react';
import Link from 'next/link';
import { LanguagesProps } from '@interfaces/interfaces';
import { Flex } from '@mantine/core';
import LanguageImageRender from '@/app/shared/components/header/top-bar/components/LanguageImageRender';


const LanguageBar = memo(({ items }: { items: LanguagesProps[] }) => {
  const findId = items.find((language) => language.id)!;
  if (!findId) {
    return null;
  }

  return (
    <Flex w="10rem" justify="center" gap={10} align='center'>
      {findId &&
        items.map(({ id, flag }) => (
          <Link key={id} href="/" style={{height: '100%'}}>
            <LanguageImageRender id={id} flag={flag} />
          </Link>
        ))}
    </Flex>
  );
});
LanguageBar.displayName = 'LanguageBar';
export default LanguageBar;
