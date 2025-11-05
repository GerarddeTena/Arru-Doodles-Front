import { memo, useState } from 'react';
import Link from 'next/link';
import { NavLinks } from '@utils/content/links';
import { Button, Group, Input, MantineProvider, useMantineTheme } from '@mantine/core';
import style from './NavbarButtons.module.css';


const LinkActionsNavbar = memo(() => {
  const themeColor = useMantineTheme();
  return (
    <MantineProvider theme={themeColor}>
      <Group justify="space-evenly" w='100%' align="center">
        {NavLinks.map(({ link, text }) => (
          <Button key={link} className={style.button} component={Link} href={link}>
            {text}
          </Button>
        ))}
      </Group>
    </MantineProvider>
  );
});

const SearchActionsNavbar = memo(() => {
  const [value, setValue] = useState('');
  return (
    <Input
      w="25%"
      mr={5}
      value={value}
      onChange={(event) => setValue(event.currentTarget.value)}
      onKeyDown={(event) => event.key === 'Enter' && setValue('')}
    />
  );
});

LinkActionsNavbar.displayName = 'LinkActionsNavbar';
SearchActionsNavbar.displayName = 'SearchActionsNavbar';

export { LinkActionsNavbar, SearchActionsNavbar };
