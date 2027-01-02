/* 
import { test, expect } from '../../src/fixtures/apifixtures';

const endPoint = '/public/v2/users';

test.describe('Running E2E GoREST CRUD API tests', () => {

    test('GET API - get all users', async ({ apiHelper }) => {

        const response = await apiHelper.get(endPoint);

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBeTruthy();

    });

}); */

import { ApiHelper } from '../../src/api/ApiHelper';
import {test, expect} from '../../src/fixtures/apifixtures'

const TOKEN = process.env.API_TOKEN!;
const endPoint = "/public/v2/users";
let userId : number;
let AUTH_HEADER = {
    Authorization: `Bearer ${TOKEN}`
}

test.describe.serial('running E2E go rest curd api tests',  () => {

    //GET Test
    test('@regression GET API - get all users ', async ({apiHelper}) =>{
       let response =  await apiHelper.get(endPoint, AUTH_HEADER);
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    })

    // Post Test
    test('POST API -- create an user', async({apiHelper}) =>{
          // user javascript object
        let userData = {
            name:  "pw api user",
            email: `pwapi_${Date.now()}@open.com`,
            gender: "male",
            status: "active"
        };
    let response = await apiHelper.post(endPoint, userData, AUTH_HEADER );
    expect((response).status).toBe(201);
    userId =  response.body.id;
    console.log('The new user id is : ' + userId);
    })

       // Update Test
    test('@regression PUT API -- update an user', async({apiHelper}) =>{
          // user javascript object
        let userData = {
            name:  "pw api user updated",
            status: "inactive"
        };
    let response = await apiHelper.put(`${endPoint}/${userId}`, userData, AUTH_HEADER );
    expect((response).status).toBe(200);
    expect(response.body.name).toBe(userData.name);
    expect(response.body.status).toBe(userData.status);
    })

    // Delete Test
    test('@regression DELETE API -- delete an user', async({apiHelper}) =>{
       
    let response = await apiHelper.delete(`${endPoint}/${userId}`, AUTH_HEADER );
    expect((response).status).toBe(204);

    })

})