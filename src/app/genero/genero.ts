import { Component, inject, OnInit } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { PeliculasService } from '../peliculaservice';
import { RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';


@Component({
  selector: 'app-genero',
  imports: [MatTableModule, MatFormFieldModule, MatInputModule, MatTableModule, RouterLink],
  templateUrl: './genero.html',
  styleUrl: './genero.css',
})


export class Genero implements OnInit{
  private peliculaservice = inject(PeliculasService)

  ngOnInit(): void {
    this.ObtenerGenero();
  }
    
  displayedColumns: string[] = ['idGenero', 'nombre'];
  dataSource = new MatTableDataSource();

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  ObtenerGenero(){
    this.peliculaservice.ObtenerGenero().subscribe( data =>{
      console.log(data);
      this.dataSource.data = data;
    })
  }

  
}