import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(

    private matSnackBar : MatSnackBar
  ) { }

  snckBar(msg : string){
    this.matSnackBar.open(msg, "Close",{
      horizontalPosition: "left",
      verticalPosition :"top",
      duration:2000
    })
  }

  
}
