import { memo, useState } from 'react';
import { Group, Input, MantineProvider, useMantineTheme } from '@mantine/core';
import { NavLinksMapped } from '@app/shared/components/navigation/navbar-actions/components/NavLinks';


const LinkActionsNavbar = memo(() => {
  const themeColor = useMantineTheme();
  return (
    <MantineProvider theme={themeColor}>
      <Group justify="space-evenly" w="100%" align="center">
        <NavLinksMapped />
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
