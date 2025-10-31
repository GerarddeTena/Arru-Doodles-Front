import { memo } from 'react';
import Image from 'next/image';
import NunHadaSVG from '@public/NunHada.svg';
const NunHada = memo(() => <Image
    src={NunHadaSVG}
    alt='Nuna Dressed as a fairy'
    width={250}
    height={170}
    preload
    />

);
export default NunHada;