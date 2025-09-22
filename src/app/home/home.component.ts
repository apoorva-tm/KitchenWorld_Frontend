import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [  CommonModule, HeaderComponent,FooterComponent,RouterLink,ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
  reviews:any[]=[];
  constructor(private api:ApiService){}
  ngOnInit(): void {
    this.getTestimony();
  }


  getTestimony(){
    this.api.getTestimony().subscribe({
      next:(res:any)=>{
        this.reviews = res;
      },
      error:(err:any)=>{
        console.error('Error Fetching reviews',err);
        
      }
    })
  }
}







// import { firstValueFrom } from 'rxjs';

// export class HomeComponent implements OnInit {
//   reviews:any[]=[];

//   constructor(private api:ApiService){}

//   async ngOnInit() {
//     try {
//       this.reviews = await firstValueFrom(this.api.getTestimony());
//     } catch (err) {
//       console.error('Error fetching reviews', err);
//     }
//   }
// }

