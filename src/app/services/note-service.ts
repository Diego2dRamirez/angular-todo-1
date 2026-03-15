import { Injectable } from '@angular/core';
import { Note } from '../interfaces/note';

@Injectable({
  providedIn: 'root',
})
export class NoteService {
  notes: Note[];

  constructor() {
    this.notes = [
      {
        id: this.createID(),
        title: "Aprender Angular",
        marked: true
      },
      {
        id: this.createID(),
        title: "Repasar NextJs",
        marked: false
      },
      {
        id: this.createID(),
        title: "Ejercicios de Astro",
        marked: false
      },
    ]
  }

  updateTitle(id: string, newTitle: string) {
    const updateNote = this.notes.find(note => note.id === id);
    if (!updateNote) return;
    updateNote.title = newTitle;
  }
  updateMarked(id: string) {
    const updateNote = this.notes.find(note => note.id === id);
    if (!updateNote) return;
    updateNote.marked = !updateNote.marked;
  }
  createID() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

  createNote(note: Note) {
    this.notes.unshift(note)
  }
}
