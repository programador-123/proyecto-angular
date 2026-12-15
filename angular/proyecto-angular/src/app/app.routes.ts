import { Routes } from '@angular/router';
import { Home } from './share/components/home/home';
import { Productos } from './share/components/productos/productos';
import { Contacto } from './share/components/contacto/contacto';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'productos', component: Productos },
  { path: 'contacto', component: Contacto }
  /**
    * Otras rutas pueden ser agregadas aquí según sea necesario
    * {
    * path: '', component: HomeComponent
    * loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
    * }
  **/
];