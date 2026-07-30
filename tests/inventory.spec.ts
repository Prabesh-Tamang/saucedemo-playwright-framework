import {test , expect } from "@playwright/test" ; 
import { InventoryPage} from "../pages/InventoryPage";
import { LoginPage } from "../pages/LoginPage";

let loginPage : LoginPage ; 
let inventory : InventoryPage ; 

test.beforeEach(async({page})=>{
    loginPage = new LoginPage(page);
    inventory = new InventoryPage(page);
    await loginPage.open();
    await loginPage.login(
        "standard_user",
        "secret_sauce"
    ) ;
});

test("User is redirected to the inventory page after login", async ({ page }) => {
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  
});
test("Inventory page displays six products",async()=>{
  await expect(
    inventory.getInventoryItems()
).toHaveCount(6);
});

test("Inventory Page displays the Products Title",async()=>{
await expect(
    inventory.getPageTitle()
).toHaveText("Products");
})

// test("Cart badge shows 1 after adding a product", async () => {
//     await inventory.addProductToCart("Sauce Labs Bike Light");
//     await expect(inventory.getCartBadge()).toHaveText("1");
// });

test("Cart badge shows 3 after adding multiple products", async () => {
    const products = [
    "Sauce Labs Backpack",
    "Sauce Labs Bike Light",
    "Sauce Labs Bolt T-Shirt",
    ]
    
    for(const product of products ){
        await inventory.addProductToCart(product);
    }
    await inventory.goToCart();
    await expect(inventory.getCartBadge()).toHaveText(String(products.length));

    // const cartItems = await inventory.getCartItemNames();
    // expect (cartItems.sort()).toEqual(products.sort());
});