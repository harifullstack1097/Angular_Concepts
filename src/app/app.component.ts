import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  // imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'

})
export class AppComponent {
  title = 'AngularIntro';
  subjectname:string ="Agular";




 getCustomername():string{
  return "Hrk_1097";
 }


 //property data binding

Admin_role ="Admin"

evntmouseover(testvalue:string){
  console.log(testvalue);
}






}


