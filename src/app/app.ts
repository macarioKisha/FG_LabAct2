import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  
  recipeName: string = "Burger";
  orders: number = 1;
  ingredients: string = "Bun, burger steak, cucumber,tomato,mayonnaise, ketchup, cheese";

  updateRecipe(newRecipeName: string, newOrders: string, newIngredients: string) {
  
    this.recipeName = newRecipeName;
    this.orders = Number(newOrders);
    this.ingredients = newIngredients;
  }
}