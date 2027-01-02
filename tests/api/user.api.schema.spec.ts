// Schema - Type of response data
// ajv third part library provided by node js libarary for the schema validation
// installation via terminal - npm install ajv

import { ApiHelper } from '../../src/api/ApiHelper';
import {test, expect} from '../../src/fixtures/apifixtures'
import Ajv from 'ajv';
import * as fs from 'fs';
const TOKEN = process.env.API_TOKEN;
const endPoint = "/public/v2/users";
let AUTH_HEADER = {
    Authorization : `Bearer ${TOKEN}`
};

// To set up the Ajv library, here Ajv is a class
let ajv = new Ajv();

// // To define the JSON schema:
/* let userSchema = {
  "type": "object",
  "properties": {
    "id": {
      "type": "number"
    },
    "name": {
      "type": "string"
    },
    "email": {
      "type": "string"
    },
    "gender": {
      "type": "string"
    },
    "status": {
      "type": "string"
    }
  },
  "required": [
    "id",
    "name",
    "email",
    "gender",
    "status"
  ]
}; */
/* let userArraySchema = {
   "type": "array",
  "items": userSchema
} */

  let userArraySchema ={
    "type": "array",
    "items": JSON.parse(fs.readFileSync('./src/schema/userschema.json','utf-8'))
  }

test('@smoke Get an user - schema test', async ({apiHelper})=> {
    // User JS Object :
      let userData = {
                name:  "pw user",
                email: `pwapi_${Date.now()}@open.com`,
                gender: "male",
                status: "active"
            };
        let response = await apiHelper.post(endPoint, userData, AUTH_HEADER );
        expect((response).status).toBe(201);
        let userId =  response.body.id;
        console.log('The new user id is : ' + userId);
    // get an user
    let getUserResponse = await apiHelper.get(`${endPoint}/${userId}`, AUTH_HEADER);
    expect(getUserResponse.status).toBe(200);
    // Verify the response schema
    // let validate = ajv.compile(userSchema);
    let validate = ajv.compile(JSON.parse(fs.readFileSync('./src/schema/userschema.json','utf-8')));
    let isSchemaValid = validate(getUserResponse.body);
    if(!isSchemaValid){
        console.log("SCHEMA ERRORS: ", validate.errors);
    }
    expect(isSchemaValid).toBeTruthy();
})

test('@smoke @regression Get all users - schema test', async ({apiHelper})=> {
    // get all users
    let getUsersResponse = await apiHelper.get(endPoint, AUTH_HEADER);
    expect(getUsersResponse.status).toBe(200);
    // Verify the response schema
    let validate = ajv.compile(userArraySchema);
    let isSchemaValid = validate(getUsersResponse.body);
    if(!isSchemaValid){
        console.log("SCHEMA ERRORS: ", validate.errors);
    }
    expect(isSchemaValid).toBeTruthy();
})