import{test,expect}from "@playwright/test";

//syntax
/* test("title",()=>{

//step1
// step2
// step3
// 

}) */

//fixture -global variable :page,broweser,

test("verify title",async({page})=>{

   await page.goto("https://in.pinterest.com/");

    let title:string=await page.title();
    console.log("title is:"+title);

    await expect(page).toHaveTitle("Pinterest - India");
})




