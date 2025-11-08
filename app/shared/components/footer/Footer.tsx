'use client';

import { memo } from 'react';
import { ModalSignUp } from '@app/shared/components/footer/footer-trigger/ModalSignUp';
import { ModalTrigger } from '@app/shared/components/footer/footer-trigger/ModalTrigger';
import { FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';
import { ActionIcon, Flex } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import classes from './Footer.module.css';

const Footer = memo(() => {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <Flex
      direction={{
        base: 'column',
        sm: 'column',
        md: 'row',
        lg: 'row',
      }}
      justify="center"
      align="center"
      className={classes.footer}
    >
      <ModalTrigger open={open} />
      <ModalSignUp opened={opened} onClose={close} />
      <Flex
        w='50%'
        justify='center'
        align="center"
        gap={20}
        mt='5rem'
      >
        <ActionIcon size="3rem" color="transparent" variant="outline">
          <FaYoutube size={25} />
        </ActionIcon>
        <ActionIcon size="3rem" color="transparent" variant="outline">
          <FaInstagram size={25} />
        </ActionIcon>
        <ActionIcon size="3rem" color="transparent" variant="outline">
          <FaTiktok size={25} />
        </ActionIcon>
      </Flex>
    </Flex>
  );
});
Footer.displayName = 'Footer';

export default Footer;
