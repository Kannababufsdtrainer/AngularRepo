import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Authservice } from '../authservice';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
username:string='';
password:string='';
message:string='';
constructor(public router:Router, public authservice:Authservice){}
login(){
if(this.username==='mygominds' && this.password==='mgm@1234'){
this.message="login successfull"
this.authservice.login(this.username);
alert('login success!');
this.router.navigate(['/home']);
}
else{
  this.message ="invalid username or password"
}
}
}
