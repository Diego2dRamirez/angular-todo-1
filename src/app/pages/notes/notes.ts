import { Component } from '@angular/core';
import { NoteService } from '../../services/note-service';

@Component({
  selector: 'app-notes',
  imports: [],
  templateUrl: './notes.html',
  styleUrl: './notes.css',
})
export class Notes {
  constructor(public noteService: NoteService) { }
}
