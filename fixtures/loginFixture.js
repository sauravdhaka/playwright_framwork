import {test as myTest} from "../lambdatest-setup.js"
import base from "@playwright/test";
import LoginPage from "../support/PageObjectModel/loginPage.js"

exports.test = myTest.extend({
    loginPage : async({page},use)=>{
        await use(new LoginPage(page))
    }
})

exports.expect = base.expect;