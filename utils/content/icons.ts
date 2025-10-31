import {
      FaRegCircleUser,FaMagnifyingGlass
} from "react-icons/fa6";
import {GiShoppingCart } from "react-icons/gi";
import {Icons} from "@interfaces/interfaces";
export const icons: Icons[] = [
    {key: 'cart', icon: GiShoppingCart , redirect: '/shop'},
    {key: 'magnify', icon: FaMagnifyingGlass , redirect: '/search-bar'},
    {key: 'profile', icon: FaRegCircleUser, redirect: '/profile/user-profile'}
]