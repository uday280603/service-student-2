export interface Istudent {
  stdId: number;
  fname: string;
  lname: string;
  email: string;
}


export interface Ires<T>{
    msg : string ,
    data : Istudent
}