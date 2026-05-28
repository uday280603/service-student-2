import { Injectable } from "@angular/core";
import { Ires, Istudent } from "../model/Istudent";
import { Observable, of, Subject } from "rxjs";
import { SnackBarService } from "./snackbar.service";





@Injectable({
    providedIn :'root'
})
export class StudentService{

  private emitEditObj$ : Subject<Istudent> = new Subject<Istudent>();
  ediObjObs : Observable<Istudent> = this.emitEditObj$.asObservable()
    stuArr : Istudent[] = [
  {
    stdId: 101,
    fname: "Rahul",
    lname: "Sharma",
    email: "rahul.sharma@example.com"
  },
  {
    stdId: 102,
    fname: "Priya",
    lname: "Patil",
    email: "priya.patil@example.com"
  },
  {
    stdId: 103,
    fname: "Amit",
    lname: "Verma",
    email: "amit.verma@example.com"
  }
]

    constructor( private _snackBar : SnackBarService){}

    fetchAll() : Observable<Istudent[]>{
        return of(this.stuArr)

    }

    createStudent(newObj : Istudent) : Observable<Ires<Istudent>>{
      this.stuArr.unshift(newObj);
      return of({
        msg : `New Student with id ${newObj.stdId} is Added Successfully...!`,
        data : newObj

      })

    }

    onEdit(editObj : Istudent){
      this.emitEditObj$.next(editObj)
    }

    onUpdatedObj(updatedObj : Istudent) : Observable<Ires<Istudent>>{
      let GETINDEX = this.stuArr.findIndex(s => s.stdId === updatedObj.stdId);
      this.stuArr[GETINDEX] = updatedObj;
      return of({
        msg : `Student with id ${updatedObj.stdId} is Updated Successfully..!`,
        data : updatedObj
      })
    }

    onRemove(removeId : number) : Observable<Ires<Istudent>>{
      let GETINDEX = this.stuArr.findIndex(s => s.stdId === removeId);
      let arr =this.stuArr.splice(GETINDEX,1);
      return of({
        msg : `The Student with id ${removeId} is Removed Successfully..!`,
        data :arr[0]
      })
    }

}