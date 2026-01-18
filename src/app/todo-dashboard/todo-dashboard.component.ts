import { Component, OnInit } from '@angular/core';
import { Itodo } from '../model/todo';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  constructor() { }

  EditOBj !: Itodo

  ngOnInit(): void {
  }

todoArr : Array<Itodo>= [
  {
    name : "TS",
    id : "123"
  },
  {
    name : "Js",
    id : "124"
  }
]

onAddTodo(todo : Itodo){
  this.todoArr.push(todo)
}

OnEditObj(todo : Itodo){
  this.EditOBj = todo
}

updateTodo(todo : Itodo){
  let getIndex = this.todoArr.findIndex(p => p.id === todo.id)
  this.todoArr[getIndex] = todo
}


}
