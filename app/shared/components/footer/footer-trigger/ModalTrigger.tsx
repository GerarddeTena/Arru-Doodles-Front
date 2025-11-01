import NunHada from '@app/shared/components/footer/footer-logo/NunHada';
import { ModalTriggerProps } from '@interfaces/interfaces';
import { Button, Stack } from '@mantine/core';


export const ModalTrigger = ({ open } : {open: ModalTriggerProps}) => (
  <Stack align="flex-start" justify="center" gap="xs" h={300}>
    <NunHada />
    <Button variant="default" onClick={open}>
      Open modal
    </Button>
  </Stack>
);
