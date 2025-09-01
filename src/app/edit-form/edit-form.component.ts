import { Component, EventEmitter, Output } from '@angular/core';
import { DUMMY_CONTACTS } from '../../dummy.contact';
import { CommonModule } from '@angular/common';
import { FormsModule} from '@angular/forms';


@Component({
  selector: 'app-edit-form',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './edit-form.component.html',
  styleUrl: './edit-form.component.css'
})
export class EditFormComponent {

contacts = [...DUMMY_CONTACTS];
isEditContact = false;
 @Output() cancelEdit = new EventEmitter<void>();


 newContact =
    {
      id: '0',
      name: '',
      contact: '',
    };

    onSubmit() {
    console.log('Updated contact:', this.newContact);
    this.isEditContact = false;
    }
    onUpdate(){

    }
  onCancel(){
      this.cancelEdit.emit();
  }
 }
