import { Component } from '@angular/core';
import { DUMMY_CONTACTS } from '../../dummy.contact';
import {  FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EditFormComponent } from "../edit-form/edit-form.component";

@Component({
  selector: 'app-add-form',
  standalone: true,
  imports: [FormsModule, CommonModule, EditFormComponent],
  templateUrl: './add-form.component.html',
  styleUrl: './add-form.component.css'
})
export class AddFormComponent {

   contacts = [...DUMMY_CONTACTS]; //It creates a copy of the DUMMY_CONTACTS array and assigns it to the contacts property.
    showAddForm = false;
    isEditContact = false;  //use to close the edit dialogue box bcz it is always displayed on the screen so if we set this as a false then it will close the dialogue box and open when we clicked on it

    newContact ={
      id: 0 ,
      name: '',
      contact: '',
    };


    //to create the form
    createForm() {
      this.showAddForm = !this.showAddForm;
      this.newContact = { id: 0 , name: '', contact: '' };
    }

    //to add the contacts
    addContact() {
      const newId = (this.contacts.length + 0).toString();
      this.contacts.push({... this.newContact, id: newId });

    }

  //To Edit the contact details
     onEdit() {
      this.isEditContact = true;

    }

  //to delete the contacts
    deleteContact(id: string)
      {
        this.contacts = this.contacts.filter((contact) => contact.id !== id );

      }


    onSubmit() {
    console.log('Updated contact:', this.contacts);
    this.isEditContact = true;
  }
}
