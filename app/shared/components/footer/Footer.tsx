import { memo } from 'react';
import NunHada from '@app/shared/components/footer/footer-logo/NunHada';
import { FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';
import { ActionIcon, Container, Group } from '@mantine/core';
import classes from './Footer.module.css';


const Footer = memo(() => {
  return (
    <div className={classes.footer}>
      <Container fluid h='10rem' className={classes.inner}>
        <NunHada />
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
      </Container>
    </div>
  );
});
Footer.displayName = 'Footer';

export default Footer;