import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [HeaderComponent,FooterComponent,RouterLink],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.css'
})
export class RecipesComponent  implements OnInit{

  allRecipes:any=[]

  constructor(private api:ApiService,private route:Router){}
ngOnInit(): void {
  this.getAllRecipe()
}
  getAllRecipe(){
    try{
this.api.getAllRecipes().subscribe((item:any)=>{
  console.log(item);
  this.allRecipes=item
  
})
    }
    catch(err){
      console.log("Error"+err);
      
    }
  }
viewRecipe(id:any){
  if(sessionStorage.getItem('token')){
    this.route.navigateByUrl(`/View-Recipe/${id}`)
  }
  else{
    alert("Please Login")
  }
}
}
