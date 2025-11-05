'use client';
import { memo } from 'react';
import { FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';
import { ActionIcon, Container, Group } from '@mantine/core';
import classes from './Footer.module.css';
import { ModalTrigger } from '@app/shared/components/footer/footer-trigger/ModalTrigger';
import { ModalSignUp } from '@app/shared/components/footer/footer-trigger/ModalSignUp';
import { useDisclosure } from '@mantine/hooks';
import { ColorSchemeToggle } from '@components/ColorSchemeToggle/ColorSchemeToggle';


const Footer = memo(() => {
  const [opened, {open, close}] = useDisclosure(false)

  return (
    <div className={classes.footer}>
      <Container fluid h='10rem' className={classes.inner}>
        <ModalTrigger open={open} />
        <ModalSignUp opened={opened} onClose={close} />
        <Group gap={0} className={classes.links}>
          <ActionIcon size="3rem" color="transparent" variant="outline">
            <FaYoutube size={25} />
          </ActionIcon>
          <ActionIcon size="3rem" color="transparent" variant="outline">
            <FaInstagram size={25} />
          </ActionIcon>
          <ActionIcon size="3rem" color="transparent" variant="outline">
            <FaTiktok size={25}/>
          </ActionIcon>
        </Group>
        <ColorSchemeToggle />
      </Container>
    </div>
  );
});
Footer.displayName = 'Footer';

export default Footer;