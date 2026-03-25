import { Routes } from '@angular/router';
import { Messages } from './messages/messages';
import { Registration } from './registration/registration';
import { Chat } from './chat/chat';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Messages },
    { path: 'register', component: Registration },
    { path: 'chat/:mobile', component: Chat },
];
