import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Login } from './login/login';

export const routes: Routes = [

    {path:'home',component:Home},
    {path:'about',component:About},
    {path:'contact',component:Contact},
    {path:'login',component:Login},
    {path:'',redirectTo:'/home',pathMatch:'full' },
];
