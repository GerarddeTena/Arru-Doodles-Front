// import { memo, ReactNode, useState } from 'react';
// import { NavLinkHeadCoverComponent } from '@app/shared/components/header/header-builder/HeaderBuilderComponent';
// import { NavLinksType } from '@interfaces/interfaces';
// import { IconType } from 'react-icons';
// import { NavLink, Stack } from '@mantine/core';

// const MenuRightHeadCover = memo(({ items }: { items: NavLinksType<IconType>[] }) => {
//   const [active, setActive] = useState(0);
//   return (
//     <Stack align="flex-end" pos="absolute" top={50} right={15}>
//       {items.map((item: NavLinksType<ReactNode>, index) => (
//         <NavLinkHeadCoverComponent
//           item={item}
//           active={active}
//           setActive={setActive}
//           key={item.id}
//           index={index}
//         />
//       ))}
//     </Stack>
//   );
// });
// MenuRightHeadCover.displayName = 'MenuRightHeadCover';
// export { MenuRightHeadCover };
