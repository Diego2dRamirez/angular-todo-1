import { Component, input } from '@angular/core';
import { Note } from '../../interfaces/note';
import { NoteService } from '../../services/note-service';

@Component({
  selector: 'app-note-card',
  imports: [],
  templateUrl: './note-card.html',
  styleUrl: './note-card.css',
})
export class NoteCard {

  note = input<Note>()

  constructor(public noteService: NoteService) { }

  updateTitle(id: string | undefined, e: Event) {
    if (!id) return;
    const inputHtml = e.target as HTMLInputElement;
    this.noteService.updateTitle(id, inputHtml.value);
  }

  updatedMarked(id: string | undefined) {
    if (!id) return;

    this.noteService.updateMarked(id)
  }
}
