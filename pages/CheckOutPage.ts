import{Page, Locator} from '@playwright/test'
export default class CheckOutPage{

     readonly page : Page
     readonly firstName: Locator
    readonly lastName: Locator
    readonly ZipCode: Locator
    readonly CntnBtn : Locator
     readonly FinishBtn : Locator
     readonly SuccessMsg:Locator
    

      constructor(page: Page){
        this.page=page
        this.firstName = this.page.locator('[data-test="firstName"]')
        this.lastName = this.page.locator('[data-test="lastName"]')
        this.ZipCode=  this.page.locator('[data-test="postalCode"]')
        this.CntnBtn = this.page.locator('[data-test="continue"]')
        this.FinishBtn = this.page.locator('[data-test="finish"]')
        this.SuccessMsg=this.page.getByText('Thank you for your order!')
    
        
      }
      async ConfirmOrder(firstname:string, lastname:string, zipcode:string){
        await this.firstName.fill(firstname)
        await this.lastName.fill(lastname)
        await this.ZipCode.fill(zipcode)
        await this.CntnBtn.click()
      }

      async FinshOrder(){
       await this.FinishBtn.click()
      }
      async isOrderSuccessful():Promise<Locator>{
    
      return this.SuccessMsg
     }

}