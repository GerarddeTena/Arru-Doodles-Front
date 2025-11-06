'use client';

import { memo } from 'react';
import Navbar from '@app/shared/components/header/navbar/Navbar';
import { HeadCover } from '@app/shared/components/header/top-bar/components/head-cover/HeadCover';
import { TopBar } from '@app/shared/components/header/top-bar/TopBar';
import { languagesFlags } from '@utils/content/languages';
import styles from '../Header.module.css';
import { Sidebar } from '@app/shared/components/navigation/header-actions/components/HeaderActionComponents';

const HeaderBuilderComponent = memo(() => {
  return (
    <header className={styles.header}>
      <TopBar items={languagesFlags} />
      <HeadCover />
      <Navbar />
    </header>
  );
});
HeaderBuilderComponent.displayName = 'HeaderBuilderComponent';
export { HeaderBuilderComponent };

const NavigationComponent = memo(() => (<Sidebar/>));

NavigationComponent.displayName = 'NavigationComponent';
export { NavigationComponent };
