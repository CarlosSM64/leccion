import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Genero } from './genero/genero';
import { IGenero } from './interface/peliculainterface';

@Injectable({
  providedIn: 'root'
})

export class PeliculasService {
  private http = inject(HttpClient);
  private apiUrl = 'http://cine.runasp.net/api/Generos';

  ObtenerGenero(): Observable<IGenero[]> {
    return this.http.get<IGenero[]>(this.apiUrl);
  }

}