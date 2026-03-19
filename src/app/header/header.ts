import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink,Router } from '@angular/router';
import { Authservice } from '../authservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
constructor(public authservice:Authservice, public router:Router){}
Logout(){
  this.authservice.logout();
  this.router.navigate(['/login']);
  
}

}
