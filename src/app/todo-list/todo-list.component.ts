import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../model/todo';
import { SnackbarService } from '../service/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { DialogConfig } from '@angular/cdk/dialog';
import { GetconformComponent } from '../getconform/getconform.component';
import { config } from 'rxjs';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  constructor(private SnackBar: SnackbarService,
    private _matDilog: MatDialog
  ) { }

  @Input() todoArr !: Array<Itodo>

  @Output() EditObj: EventEmitter<Itodo> = new EventEmitter<Itodo>()

  ngOnInit(): void {
  }

  onRemove(id: string) {

    let Config = new MatDialogConfig();
    Config.disableClose = true;
    Config.width = "400px";
    Config.data = `Are You sure, you want to remove todo with id ${id}`

    let getDilogRef = this._matDilog.open(GetconformComponent, Config)
    getDilogRef.afterClosed().subscribe(res => {
      if (res) {
        let getIndex = this.todoArr.findIndex(p => p.id === id)
        this.todoArr.splice(getIndex, 1)

        this.SnackBar.snckBar(`The todo with id ${id} is removed successfully !!!`)
      }
    })


  }

  onEdit(todo: Itodo) {
    this.EditObj.emit(todo)
  }


}
