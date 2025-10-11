import { Component } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
//import { FormsModule } from '@angular/forms';
import { CompAComponent } from './comp-a/comp-a.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CompAComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AngularComponents';



}

