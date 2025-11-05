import {
  HeaderBuilderComponent,
  NavigationComponent,
} from '@app/shared/components/header/header-builder/HeaderBuilderComponent';


export default function Header() {
    return (
        <>
            <HeaderBuilderComponent />
            <NavigationComponent />
        </>
    )
}