import { NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 usuarioLogueado: boolean =false
 botonLog() : void {
  this.usuarioLogueado = !this.usuarioLogueado;}
 }
