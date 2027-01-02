import { test, expect, request, APIResponse } from "@playwright/test";

let AUTH_TOKEN = {
  Authorization:
    "gorest_5na5Z4Z47PdvfF6e85ZZA4ohKVzbG3KMjvjoJZBOuQV4bLOCO",
};
test.skip("get all users GET api test", async ({ request }) => {
  let response : APIResponse = await request.get("https://gorest.co.in/public/v2/users", {
    headers: AUTH_TOKEN,
  });
//   console.log(response);
  let josnBody = await response.json();
  console.log(josnBody);
  console.log(response.status());
  console.log(response.statusText());
  expect(response.status()).toBe(200);
});
test.skip("create a user POST api test", async ({ request }) => {
      // user javascript object
        let userData = {
            name:  "pw api user2",
            email: `pwapi_${Date.now()}@open.com`,
            gender: "male",
            status: "active"
        }
        // JS Object --------->  JSON Object (serialization)
         //JSON.stringfy()
    let response = await request.post("https://gorest.co.in/public/v2/users", {
        headers:AUTH_TOKEN,
        data:userData
    })
    let josnBody = await response.json();  
     console.log(josnBody);
    console.log(response.status()); //201
    console.log(response.statusText()); //Created
    expect(response.status()).toBe(201);
});
test.skip("get a specicific users GET api test", async ({ request }) => {
  let response : APIResponse = await request.get("https://gorest.co.in/public/v2/users/8750735", {
    headers: AUTH_TOKEN,
  });
//   console.log(response);
  let josnBody = await response.json();
  console.log(josnBody);
  console.log(response.status()); //200
  console.log(response.statusText()); //OK
  expect(response.status()).toBe(200);
});
test.skip("update a user PUT api test", async ({ request }) => {
      // user javascript object
        let userData = {
            name:  "vvsrinivas99",
            email: "vvsrinivas@user99.com",
            gender: "male",
            status: "inactive"
        }
        // JS Object --------->  JSON Object (serialization)
         //JSON.stringfy()
    let response = await request.put("https://gorest.co.in/public/v2/users/8750735", {
        headers:AUTH_TOKEN,
        data:userData
    })
    let josnBody = await response.json();  
     console.log(josnBody);
    console.log(response.status()); // 200
    console.log(response.statusText()); // OK
    expect(response.status()).toBe(200);
});
test.skip("update a user PATCH api test", async ({ request }) => {
      // user javascript object
        let userData = {
            name:  "vvsrinivas99",
            status: "active"
        }
        // JS Object --------->  JSON Object (serialization)
         //JSON.stringfy()
    let response = await request.patch("https://gorest.co.in/public/v2/users/8750735", {
        headers:AUTH_TOKEN,
        data:userData
    })
    let josnBody = await response.json();  
     console.log(josnBody);
    console.log(response.status()); // 200
    console.log(response.statusText()); // OK
    expect(response.status()).toBe(200);
});

test.skip("update a user DELETE api test", async ({ request }) => {

    let response = await request.delete("https://gorest.co.in/public/v2/users/8750735", {
        headers:AUTH_TOKEN,
    })
    console.log(response.status()); // 204
    console.log(response.statusText()); // No Content
    expect(response.status()).toBe(204);
});