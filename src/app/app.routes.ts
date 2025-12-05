import { Routes } from '@angular/router';
import { StartPageComponent } from './pages/start-page/start-page';
import { RegisterComponent } from './pages/register/register';
import { LoginComponent } from './pages/login/login';


export const routes: Routes = [
  { path: '', redirectTo: 'startpage', pathMatch: 'full' },
  { path: 'startpage', component: StartPageComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent }

];
