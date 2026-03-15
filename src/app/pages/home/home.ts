import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { CreateNote } from '../../components/create-note/create-note';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CreateNote],
  // templateUrl: './home.html',
  template: `
 <section>
   <app-create-note></app-create-note>
 </section>
  `,
  // styleUrl: './home.css',
  styles: `
    section{
      display: flex;
      justify-content: center;
      align-items: center;
      height: 40rem;
      margin-top: 2rem;
    }
  `,
})
export class Home {

}
