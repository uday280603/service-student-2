import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SnackBarService } from '../../service/snackbar.service';
import { StudentService } from '../../service/studentService.service';
import { Istudent } from '../../model/Istudent';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss'],
})
export class StudentFormComponent implements OnInit {
  isinEditMode: boolean = false;

  @ViewChild('studentForm') studentForm!: NgForm;
  editObjToPatch!: Istudent;

  constructor(
    private _snackBar: SnackBarService,
    private _studentService: StudentService,
  ) {}

  ngOnInit(): void {
    this.geteditObj();
  }
  onAddStudent() {
    if (this.studentForm.valid) {
      let NEW_OBJ = {
        ...this.studentForm.value,
        stdId: Date.now(),
      };
      this._studentService.createStudent(NEW_OBJ).subscribe({
        next: (data) => {
          this._snackBar.openSnack(data.msg);
          this.studentForm.reset();
        },
        error: (err) => {
          this._snackBar.openSnack(err);
        },
      });
    }
  }

  geteditObj() {
    this._studentService.ediObjObs.subscribe({
      next: (data) => {
        this.studentForm.form.patchValue(data);
        this.isinEditMode = true;
        this.editObjToPatch = data;
      },
      error: (err) => {
        this._snackBar.openSnack(err);
      },
    });
  }

  onUpdate() {
    if (this.studentForm.valid) {
      let UPDATED_OBJ = {
        ...this.studentForm.value,
        stdId: this.editObjToPatch.stdId,
      };
      this._studentService.onUpdatedObj(UPDATED_OBJ).subscribe({
        next: (data) => {
          this._snackBar.openSnack(data.msg);
          this.studentForm.reset();
          this.isinEditMode = false;
        },
        error: (err) => {
          this._snackBar.openSnack(err);
        },
      });
    }
  }
}
