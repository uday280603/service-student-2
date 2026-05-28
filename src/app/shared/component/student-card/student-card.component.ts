import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../service/studentService.service';
import { Istudent } from '../../model/Istudent';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { combineLatest } from 'rxjs';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackBarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-card',
  templateUrl: './student-card.component.html',
  styleUrls: ['./student-card.component.scss']
})
export class StudentCardComponent implements OnInit {
  getAllStudents!: Istudent[];

  constructor(private _studentService : StudentService , private _matDialog : MatDialog , private _snackBar : SnackBarService) { }

  ngOnInit(): void {
    this.getAll()
  }
  getAll(){
    this._studentService.fetchAll().subscribe({
      next : data =>{
        this.getAllStudents = data;
      }
    })
  }


  onEditStd(editObj : Istudent){
    this._studentService.onEdit(editObj);

  }

  onRemoveStd(removeId : number){
    let config = new MatDialogConfig();
    config.width  = '400px',
    config.disableClose = true;
    config.data = `Are you sure to remove the studdent with id ${removeId}..? `;
    let _matRef = this._matDialog.open(GetConfirmComponent,config);
    _matRef.afterClosed().subscribe(getConfirm =>{
      if(getConfirm){
      this._studentService.onRemove(removeId)
      .subscribe({
        next : data =>{
        this._snackBar.openSnack(data.msg)
        },
        error : err =>{
          this._snackBar.openSnack(err)
        }
      })
      }
    })

    
  }


  trackByFun(index: number , item : Istudent){
    return item.stdId
  }
}
