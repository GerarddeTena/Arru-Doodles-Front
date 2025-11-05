import { memo, useState } from 'react';
import { MenuHeaderNavLinksProps } from '@interfaces/interfaces';
import { NavLink, Stack } from '@mantine/core';

const MenuRightHeadCover = memo(({ items }: { items: MenuHeaderNavLinksProps[] }) => {
  const [active, setActive] = useState(0);
  return (
    <Stack align="flex-end" pos="absolute" top={50} right={15}>
      {items.map((item: MenuHeaderNavLinksProps, index) => (
        <NavLink
          key={item.id}
          leftSection={item.text}
          rightSection={<i>{item.icon}</i>}
          href={item.link}
          active={active === index}
          onClick={() => setActive(index)}
          variant='filled'
        />
      ))}
    </Stack>
  );
});
MenuRightHeadCover.displayName = 'MenuRightHeadCover';
export { MenuRightHeadCover };
