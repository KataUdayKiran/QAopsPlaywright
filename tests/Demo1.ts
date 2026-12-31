
import{expect, type Locator,type Page} from "@playwright/test";

let message1:string ="hello";
message1 = "hss" //2 number not allowed
console.log(message1)
let num: number=2;
console.log(num)
let fg: boolean =true;

let num1:number[] =[1,2,3,4]

let name1: any ="bbhhw"; //any means it will read value 
//and assign data type same as js

name1 =2;


function add(a:number,b:number):number{
    return a+b;
}

add(1,5);

// //object
// let userdata:{name:string,age:number} ={name:"uday",age:24};
// userdata.location ="vizag"; //this is not valid in ts because it doesn't find location key where as in js it's valid , if it doesn't found it adds that value
// //even with this error if we run it succesfully complies to js  but it show warning 



class CartPage{

    page:Page;
    cartList: Locator;
    checkout : Locator;

    constructor(page:any){
    this.page = page
    this.cartList=page.locator("div li");  
    this.checkout= page.locator("text=Checkout");
    }


}






export {};