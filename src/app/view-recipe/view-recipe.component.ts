import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-view-recipe',
  standalone: true,
  imports: [HeaderComponent,FooterComponent,RouterLink],
  templateUrl: './view-recipe.component.html',
  styleUrl: './view-recipe.component.css'
})
export class ViewRecipeComponent implements OnInit{
recipeId:string=""
recipe:any={}
relatedRecipe:any=[]
  constructor(private ar:ActivatedRoute,private api:ApiService){}
ngOnInit(): void {
  this.ar.params.subscribe((item:any)=>{
    console.log(item);
    this.recipeId=item.id
    this.getARecipe(this.recipeId)
     
  })
}
getARecipe(recipeId:string){
  try{
this.api.getARecipes(recipeId).subscribe((res:any)=>{
  console.log(res);
  this.recipe=res
  this.getRelatedRecipe(res.cuisine)
})
  }
  catch(err){
    console.log("Error"+err);
    
  }
}

getRelatedRecipe(cuisine:any){
  try{
this.api.getRelatedRecipe(cuisine).subscribe((res:any)=>{
  console.log(res);
  this.relatedRecipe=res
})
  }
  catch(err){
 console.log("Error"+err);
  }

}
}
