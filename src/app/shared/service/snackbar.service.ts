import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";




@Injectable({
    providedIn :'root'
})
export class SnackBarService {
    constructor(private _snackbar : MatSnackBar){}
    openSnack(msg : string){
        this._snackbar.open(msg ,'close',{
            horizontalPosition :'center',
            verticalPosition : 'bottom',
            duration : 3000
            
        })
    }
}