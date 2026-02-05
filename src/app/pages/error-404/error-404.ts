import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  // Selector para la página de error.
  selector: 'app-error-404',
  // Importamos RouterModule para poder poner enlaces de navegación.
  imports: [RouterModule],
  templateUrl: './error-404.html',
  styleUrl: './error-404.css',
})
export class Error404 {
  // Lógica para cuando el usuario se pierde.
}
