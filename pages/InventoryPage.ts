
import {Page } from "@playwright/test" ; 
export class InventoryPage {
    readonly page : Page ; 
    constructor (page : Page) {
        this.page = page ; 
    }


    async addProductToCart(productName : string ) { 
        await this.page 
        .locator(".inventory_item")
        .filter({ hasText : productName})
        .getByRole("button" , {
            name : "Add to cart"
        })
        .click() ; 
    }
// hardCoded just for Reference
/* async addProductToCart() { 
        await this.page 
        .locator(".inventory_item")
        .filter({ hasText : "Sauce Labs Bike Light"})
        .getByRole("button" , {
            name : "Add to cart"
        })
        .click() ; 
    }*/
    
async goToCart() {
    await this.page.locator("[data-test='shopping-cart-link']").click();
}

getCartBadge() {
    return this.page.locator("[data-test='shopping-cart-link']");
}

getInventoryItems() {
    return this.page.locator(".inventory_item");
}

getPageTitle(){
    return this.page.locator("[data-test='title']")
}

// // get The name of items
// getCartItemNames(){
//     return this.page.locator(".cart_item .inventory_item_name").allTextContents();
// }

getSortDropdown() {
    return this.page.locator(".product-sort-container").allTextContents();

}

sortProducts(){
    return this.page.getByTestId("product-sort-container").allTextContents();
}

}



