import { ApiHelper } from '../../src/api/ApiHelper';
import {test, expect} from '../../src/fixtures/apifixtures'
const TOKEN = process.env.API_TOKEN;
const endPoint = "/public/v2/users";
let AUTH_HEADER = {
    Authorization : `Bearer ${TOKEN}`
};

// helper - Create a Generic Function to create a user by using POST CALL.

async function createUser(apiHelper:any){
       // user javascript object
        let userData = {
            name:  "PWAPIVasu",
            email: `PWAPIVasu_${Date.now()}@open.com`,
            gender: "male",
            status: "active"
        };
    let response = await apiHelper.post(endPoint, userData, AUTH_HEADER );
    expect(response.status).toBe(201);
    return response.body;
}

// Test1 : Create a user test and verify that user by using a AAA Patern
// POST Call -> user id -> using GET Call verify the created user id
test('@regression create a user test', async ({apiHelper}) =>{
    console.log('********************************************');
    // Create a User
    let userResponse = await createUser(apiHelper);
  
    // Get a user - Verification
    let getResponse = await apiHelper.get(`${endPoint}/${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body.name).toBe('PWAPIVasu');
    console.log('********************************************');
})

// Test2 : Update a user test and verify that user by using a AAA Patern
// POST Call -> user id -> using GET Call verify the created user id -> using PUT Call update the user info -> Using GET Call verify the updated user info

test('@regression update a user test', async ({apiHelper})=>{
    console.log('********************************************');
    //1. Create an User using PUT call
        let userResponse = await createUser(apiHelper);
    //2. get a user using GET call for verification
    let getResponse = await apiHelper.get(`${endPoint}/${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body.name).toBe('PWAPIVasu');

    // 3. update an user using PUT call
    let userUpdatedData = {
        name:  "PWAPIVasu-update",
        status: "inactive"
    }
    let updateResponse = await apiHelper.put(`${endPoint}/${userResponse.id}`,userUpdatedData, AUTH_HEADER);
    expect(updateResponse.status).toBe(200);
    expect.soft(updateResponse.body.name).toBe(userUpdatedData.name);
    expect.soft(updateResponse.body.status).toBe(userUpdatedData.status);

     //4. get an update user using GET call for verification
    getResponse = await apiHelper.get(`${endPoint}/${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(200);
    expect.soft(getResponse.body.name).toBe(userUpdatedData.name);
    expect.soft(getResponse.body.status).toBe(userUpdatedData.status);
    console.log('********************************************');
})

// Test3 : Delete a user test and verify that user by using a AAA Patern
// POST Call -> user id -> using GET Call verify the created user id -> using Delete Call to delete the created user info -> Using GET Call verify the deleted user info

test('@regression delete a user test', async ({apiHelper})=>{
    console.log('********************************************');
    //1. Create an User using PUT call
        let userResponse = await createUser(apiHelper);
    //2. get a user using GET call for verification
    let getResponse = await apiHelper.get(`${endPoint}/${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body.name).toBe('PWAPIVasu');

    // 3. delete an user using DELETE call
   
    let deleteResponse = await apiHelper.delete(`${endPoint}/${userResponse.id}`, AUTH_HEADER);
    expect(deleteResponse.status).toBe(204);


     //4. get an update user using GET call for verification
    getResponse = await apiHelper.get(`${endPoint}/${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(404);
    expect(getResponse.body.message).toBe('Resource not found');

console.log('********************************************');
})