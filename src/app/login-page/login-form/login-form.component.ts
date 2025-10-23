import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {HttpClient} from "@angular/common/http";
import { FormsModule } from '@angular/forms';   // For ngModel
import { HttpClientModule } from '@angular/common/http';
import { environment } from 'src/environments/environment.prod';
@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,                 // <-- for [(ngModel)]
    HttpClientModule              // <-- for HttpClient
  ],
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.css']
})
export class LoginFormComponent {


  username: string = '';
  password: string = '';


  constructor(private client:HttpClient) {
  }


     signIn() {

       console.log("username:", this.username, "password:", this.password);
    if(this.username && this.password){
      let formData = new FormData();
       formData.append('username', this.username);
       formData.append('password', this.password);
      this.client.post(`${environment.baseUrl}/authenticate`, formData).subscribe((result:any)=>{
         if(result){
           localStorage.setItem('username', this.username);
         localStorage.setItem('fullName', result['Name']);
          localStorage.setItem('token', result['token']);

        }
         }, ()=>{
    //   //   this.messageService.add({
    //   //     severity: "error",
    //   //     detail: `Invalid Credentials`,
    //   //     life: 3000
    //   //   })
       })
    //
    }
   }




}
