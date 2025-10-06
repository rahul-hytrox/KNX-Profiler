import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { ServicesPage } from './pages/services/services';
import { BlogsPage } from './pages/blogs/blogs';
import { DeveloperStuff } from './pages/developer-stuff/developer-stuff';
import { ClientProjects } from './pages/client-projects/client-projects';

export const routes: Routes = [
    { path: '', component: HomePage, pathMatch: 'full' },
    { path: 'my-services',component: ServicesPage },
    { path: 'blogs',component: BlogsPage },
    { path: 'invention',component: DeveloperStuff },
    { path: 'client-projects',component: ClientProjects },
    { path: '**', redirectTo: '', pathMatch: 'full' }
];
