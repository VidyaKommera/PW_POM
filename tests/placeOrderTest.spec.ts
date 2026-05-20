import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import ProductListPage from '../pages/ProductListPage';
import {items} from '../testData/items.json'
import CartPage from '../pages/CartPage';
import CheckOutPage from '../pages/CheckOutPage';

test.describe('Place Order Test',()=>{

  let loginPage:LoginPage
  let listPage : ProductListPage 
  let cartPage :CartPage 
  let checkout: CheckOutPage

test.beforeEach(async({page})=>{

  await page.goto('/')
  loginPage= new LoginPage(page)
  listPage = new ProductListPage(page)
  cartPage= new CartPage(page)
  checkout= new CheckOutPage(page)

  await loginPage.loginIntoApp('standard_user','secret_sauce')
  expect(await listPage.isUserValid()).toBeVisible()

})

// items.forEach((item ,index) => {
// test(`Add Item ${index + 1} to cart`,async({page})=>{
  
//   await listPage.addItemToCart(item[index].name)

// })
// })

test('Checkout Items..',async({page})=>{

await listPage.addItemToCart(items[0].name)
await listPage.addItemToCart(items[1].name)
await listPage.viewCartPage()
const itemsCount = await (await cartPage.isItemsAdded()).count()
expect(itemsCount).toBe(2)
if(itemsCount>0){
  await cartPage.checkout()
  await checkout.ConfirmOrder('vidya','sree','456322')
  await checkout.FinshOrder()
  expect(await checkout.isOrderSuccessful()).toBeVisible()
}

})

})