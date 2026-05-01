import { Routes } from '@angular/router';
import { Films } from './films/films';
import { AddFilm } from './add-film/add-film';
import { UpdateFilm } from './update-film/update-film';
import { Forbidden } from './forbidden/forbidden';
import { ListeGenres } from './liste-genres/liste-genres';
import { UserProfile } from './user-profile/user-profile';
import { canActivateAuthRole } from './guards/auth-role.guard';

export const routes: Routes = [

    {path: "films", component : Films ,  canActivate: [canActivateAuthRole], data: { role: 'ADMIN'}},
    {path: "add-film", component : AddFilm},
    {path: "update-film/:idFilm", component : UpdateFilm},
    {path:  "app-forbidden", component : Forbidden}, 
    {path: "listeGenres", component : ListeGenres}, 
    {path: "profile" , component : UserProfile},
    {path: 'forbidden', component: Forbidden},
    {path: "", redirectTo : "films" , pathMatch : "full"},  //direction vers films par defaut 

];

