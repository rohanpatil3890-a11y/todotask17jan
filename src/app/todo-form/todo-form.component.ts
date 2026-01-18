
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../model/todo';
import { SnackbarService } from '../service/snackbar.service';


@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {

  constructor(private Snackbar : SnackbarService) { }

  @ViewChild('tododForm') tododForm !: NgForm

  

  inisEditMode : boolean = false

  @Input() EditedObj !: Itodo

  @Output() AddTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() UpdateTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>();


  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['EditedObj']['currentValue']){
      this.tododForm.form.patchValue(changes['EditedObj']['currentValue'])
      this.inisEditMode = true;
    }
  }

  onAdd(){
    if(this.tododForm.valid){
      let obj : Itodo = {
        ...this.tododForm.value,
         id : Date.now().toString()
      }

      this.AddTodo.emit(obj);
      this.tododForm.reset()

      this.Snackbar.snckBar(`The todo with id ${obj.id} is creted successfully !!!`)
    }
  }

  onUpdate(){
     if(this.tododForm.valid){
      let UPDATE_OBJ : Itodo = {
        ...this.tododForm.value,
        id : this.EditedObj.id
      }
       this.UpdateTodo.emit(UPDATE_OBJ)
       this.tododForm.reset();
       this.inisEditMode = false;
       this.Snackbar.snckBar(`The todo with id ${UPDATE_OBJ.id} is updated successfully !!!`)

     }
  }


}
