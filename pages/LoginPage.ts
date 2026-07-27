
import {Page} from "@playwright/test" ; 
export class LoginPage { 
    readonly page : Page ; 
    constructor (page : Page) {
        this.page = page ; 
    }

    async open() { 
        await this.page.goto("https://www.saucedemo.com/"); 
    }
    
    getErrorMessage() {
    return this.page.getByTestId("error");
}


    async login(username : string , password : string){
        await this.page
        .getByPlaceholder("Username")
        .fill(username) ;

        await this.page
        .getByPlaceholder("Password")
        .fill(password) ;

        
        await this.page
        .getByRole("button" , {
            name : "Login"
        })
        .click() ;
    }
}



