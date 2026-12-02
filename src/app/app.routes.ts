import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SignupComponent } from './components/signup/signup.component';
import { LoginComponent } from './components/login/login.component';
import { AdminComponent } from './components/admin/admin.component';
import { ContactComponent } from './components/contact/contact.component';
import { AddMatchComponent } from './components/add-match/add-match.component';
import { AddPlayerComponent } from './components/add-player/add-player.component';
import { AddTeamComponent } from './components/add-team/add-team.component';
import { MatchesComponent } from './components/matches/matches.component';
import { TeamsComponent } from './components/teams/teams.component';
import { PlayersComponent } from './components/players/players.component';

export const routes: Routes = [
    {path:"" ,component :HomeComponent },
    {path:"signin" ,component : LoginComponent },
    {path:"inscription" ,component :SignupComponent },
    {path:"admin" ,component :AdminComponent },
    {path:"contact" ,component :ContactComponent },
    {path:"addmatch" ,component :AddMatchComponent },
    {path:"addplayer" ,component :AddPlayerComponent },
    {path:"addteam" ,component :AddTeamComponent },
    {path:"matches" ,component :MatchesComponent },
    {path:"teams" ,component :TeamsComponent },
    {path:"players" ,component :PlayersComponent },
];
