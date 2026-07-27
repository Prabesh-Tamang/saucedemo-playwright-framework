import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.open();
});

test("user can log in with valid credentials", async ({ page }) => {
  await loginPage.login("standard_user", "secret_sauce");
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});

test("user cannot log in with an invalid password", async () => {
  await loginPage.login("standard_user", "wrong_password");
  await expect(loginPage.getErrorMessage()).toBeVisible();
});

test("locked out user cannot log in", async () => {
  await loginPage.login("locked_out_user", "secret_sauce");
  await expect(loginPage.getErrorMessage()).toBeVisible();
});

test("user cannot log in with an empty username", async () => {
  await loginPage.login("", "secret_sauce");
  await expect(loginPage.getErrorMessage()).toBeVisible();
});

test("user cannot log in with an empty password", async () => {
  await loginPage.login("standard_user", "");
  await expect(loginPage.getErrorMessage()).toBeVisible();
});

// Empty username and password
test("user cannot log in with empty credentials", async () => {
  await loginPage.login("", "");
  await expect(loginPage.getErrorMessage()).toBeVisible();
});
