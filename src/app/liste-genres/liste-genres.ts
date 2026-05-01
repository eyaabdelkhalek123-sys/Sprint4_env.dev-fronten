import { Component, OnInit } from '@angular/core';
import { Genre } from '../model/genre.model';
import { FilmService } from '../services/film.service';
import { CommonModule } from '@angular/common';
import { UpdateGenre } from '../update-genre/update-genre';
import { Film } from '../model/film.model';

@Component({
  selector: 'app-liste-genres',
  imports: [CommonModule , UpdateGenre],
  templateUrl: './liste-genres.html',
  styles: ``
})
export class ListeGenres implements OnInit { 

  genres: Genre[] = []; 

  updatedGen:Genre = {"idGen":0,"nomGen":""};

  ajout: boolean = true;

  constructor(private filmService : FilmService) { } 

  ngOnInit(): void {
    this.loadGenres();
  } 

  loadGenres(): void {
    this.filmService.listeGenres().subscribe(wrapper => {
      this.genres = wrapper._embedded.genres;
        console.log(this.genres);});
  }

  genreUpdated(genre: Genre): void {
    this.filmService.ajouterGenre(genre).subscribe(() => {
      this.loadGenres();});
  }

  updateGen(gen:Genre) { 
    this.updatedGen=gen; 
      this.ajout = false;
  }
}
