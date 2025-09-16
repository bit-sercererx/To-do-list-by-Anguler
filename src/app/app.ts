import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ToDoPage } from "./pages/to-do-page/to-do-page";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, ToDoPage],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
