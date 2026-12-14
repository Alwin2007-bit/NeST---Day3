import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AboutUs } from './about_us/about-us';
import { Contact } from './contact/contact';
import { Products } from './products/products';
export const routes: Routes = [
    {
        path:'',component:Home
    },
    {
        path:'about_us',component:AboutUs
    },
    {
        path:'contact',component:Contact
    },
    {
        path:'products',component:Products
    },

];
