import { memo } from 'react';
import NunHada from '@app/shared/components/footer/footer-logo/NunHada';
import { FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';
import { ActionIcon, Container, Group } from '@mantine/core';
import classes from './Footer.module.css';


const Footer = memo(() => {
  return (
    <div className={classes.footer}>
      <Container fluid h='10rem'>
        <NunHada />
        <Group gap={0} className={classes.links} justify="flex-end" wrap="nowrap">
          <ActionIcon size="xl" color="gray" variant="subtle">
            <FaYoutube size={25} />
          </ActionIcon>
          <ActionIcon size="xl" color="gray" variant="subtle">
            <FaInstagram size={25} />
          </ActionIcon>
          <ActionIcon size="xl" color="gray" variant="subtle">
            <FaTiktok size={25}/>
          </ActionIcon>
        </Group>
      </Container>
    </div>
  );
});
Footer.displayName = 'Footer';

export default Footer;