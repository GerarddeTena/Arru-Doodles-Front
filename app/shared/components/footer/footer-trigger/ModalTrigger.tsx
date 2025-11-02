import NunHada from '@app/shared/components/footer/footer-logo/NunHada';
import { ModalTriggerProps } from '@interfaces/interfaces';
import { Box, Button } from '@mantine/core';

export const ModalTrigger = ({ open }: { open: ModalTriggerProps }) => (
  <Box h="8rem" w="100%" role="row" pos="relative">
    <div style={{position: "absolute", zIndex: 100, left: 13, top: -20 }}>
      <NunHada />
    </div>
    <Button onClick={open} pos="absolute" size='md' bottom={0} left={170} tabIndex={0} style={{ zIndex: 0 }}>
      Subscribe to our newsletter
    </Button>
  </Box>
);
