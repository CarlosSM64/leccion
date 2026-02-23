import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Component } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Genero } from './genero/genero';
import { Creargenero } from './genero/creargenero/creargenero';

export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: 'full'},
    { path: 'navbar', component: Navbar},
    { path: 'inicio', component: Inicio},
    { path: 'genero', component: Genero },
    { path: 'creargenero', component: Creargenero },
    { path: '**', redirectTo: 'inicio'} 

];
