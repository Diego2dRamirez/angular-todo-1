import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';
import { Note } from '../../interfaces/note';
import { NoteService } from '../../services/note-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-note',
  imports: [ReactiveFormsModule],
  templateUrl: './create-note.html',
  styleUrl: './create-note.css',
})
export class CreateNote {
  // noteTitle: string = '';
  form = new FormGroup({
    noteTitle: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)]
    })
  })

  constructor(public noteService: NoteService) { }

  handleSubmit = () => {
    const title = this.form.value.noteTitle?.trim() ?? '';
    if (!title) return;

    const newNote: Note = {
      id: this.noteService.createID(),
      title,
      marked: false
    }

    this.noteService.createNote(newNote)
    this.form.reset()
  }
}
