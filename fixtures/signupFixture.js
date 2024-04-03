import base from "@playwright/test"
import {test as myTest} from "../lambdatest-setup.js";
import RegisterPage from "../support/PageObjectModel/registrationPage.js"



exports.test = myTest.extend({
    registerPage : async({page},use)=>{
        await use(new RegisterPage(page))
    }
})

exports.expect = base.expect;