import NunHada from '@app/shared/components/footer/footer-logo/NunHada';
import { ModalTriggerProps } from '@interfaces/interfaces';
import { Box, Button, Group } from '@mantine/core';


export const ModalTrigger = ({ open }: { open: ModalTriggerProps }) => (
  <Box h="8rem" w={{base: '110%', sm: '100%', md: '75%', lg:'50%'}} pos="relative" >
    <Group>
      <Box style={{ position: 'absolute', zIndex: 100, left: 13, top: -20 }}>
        <NunHada />
      </Box>
      <Button
        onClick={open}
        pos="absolute"
        size="md"
        bottom={0}
        left={170}
        tabIndex={0}
        style={{ zIndex: 0 }}
      >
        Subscribe to our newsletter
      </Button>
    </Group>
  </Box>
);
