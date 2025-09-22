import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  serverUrl='http://localhost:3000'

  constructor(private http:HttpClient) { }
  

  registerAPI(reqBody:any){
  return  this.http.post(`${this.serverUrl}/api/register`,reqBody)
  }

   loginAPI(reqBody:any){
  return  this.http.post(`${this.serverUrl}/api/login`,reqBody)
  }

   addTestimony(reqBody:any){
  return  this.http.post(`${this.serverUrl}/api/addTestimony`,reqBody)
  }

   getTestimony(){
  return  this.http.get(`${this.serverUrl}/api/getTestimony`)
  }

  getAllRecipes(){
  return  this.http.get(`${this.serverUrl}/api/allRecipes`)
  }

  //append token tothe header
  appendToken(){
    let headers= new HttpHeaders()
    let token= sessionStorage.getItem("token")
    if(token){
      headers=headers.append("Authorization",`Bearer ${token}`)
    }
    return {headers}
  }

getARecipes(id: any){
  return  this.http.get(`${this.serverUrl}/api/getARecipe/${id}`,this.appendToken())
}
getRelatedRecipe(cuisine:any){
  return  this.http.get(`${this.serverUrl}/api/getRelatedRecipes?cuisine=${cuisine}`,this.appendToken())
}
  
}
