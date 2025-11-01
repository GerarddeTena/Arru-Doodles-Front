import { Modal } from '@mantine/core';
import SignUpComponent from '@app/access/auth/sign-up/Sign-Up-Component';
import { ModalProps } from '@interfaces/interfaces';

export const ModalSignUp = ({opened, onClose}: ModalProps) => {

  return(
    <Modal opened={opened} onClose={onClose} title="Sign Up" centered>
      <SignUpComponent/>
    </Modal>
  )
}