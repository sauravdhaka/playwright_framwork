import {test as myTest} from "../lambdatest-setup.js"
import base from "@playwright/test";
import MyAccountPage from "../support/PageObjectModel/myAccountPage";

exports.test = myTest.extend({
    accountPage : async({page},use)=>{
        await use(new MyAccountPage(page))
    }
})

exports.expect = base.expect;