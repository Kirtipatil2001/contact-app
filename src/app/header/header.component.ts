import { Component } from '@angular/core';
import { AddFormComponent } from "../add-form/add-form.component";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ AddFormComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

}
