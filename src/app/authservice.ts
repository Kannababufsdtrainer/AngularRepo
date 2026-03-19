import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Authservice {
  islogin=false;
  username:string='';

  login(username:string):void{
    this.islogin=true;
    this.username=username;
  }

  logout():void{
    this.islogin=false;
    this.username='';
  }
}
