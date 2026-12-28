Playwrite supports Web + API
Project / Frame Work : Web UI (browsers) + APIs(GET/POST/PUT/PATCH/DELETE)
InBuilt Fixtures : page - Page, context - BrowserContext, browser-Browser, browserName-string, request -APIRequestContext

request.GET/POST/PUT/PATCH/DELETE

test.('title', async ({page, loginPage, request, apihelper}) =>{
page.goto(); // web
request.get(); // api
loginPage.logn(); // web
apihelper.get/post(); // api
});

test.('get a user by id', async ({request, apihelper}) =>{

    request.get(); // api
    apihelper.get/post();

});
CRUD:
Create : POST
Retrive : GET
Update : PUT/PATCH
Delete : DELETE

https://www.gorest.co.in/my/tokens
token : authentication
Bearer gorest_XVB4TNXGaT7pODSvPoNhOuZQKJsMZtf2zhi3CsAj6Rz0azh0U

baseurl + endpoint
https://gorest.co.in/ + /public/v2/users
Complete url = baseurl+endpoint
https://gorest.co.in/public/v2/users

GET - 200 OK (Request successful. The server has responded as required.)
POST - 201 Created (A new resource was created successfully.)
PUT - 200 OK (Request successful. The server has responded as required.)
PATCH - 200 OK (Request successful. The server has responded as required.)
DELETE - 204 No Content(There is no content to send for this request except for headers.)
After deleted if we check
GET - 404 Not Found (Requested resource could not be found.)

---

Schema - Type of response data
ajv third part library provided by node js libarary for the schema validation
installation via terminal - npm install ajv
PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> npm install ajv

added 5 packages, and audited 22 packages in 7s

3 packages are looking for funding
run `npm fund` for details

1 high severity vulnerability

Some issues need review, and may require choosing
a different dependency.

Run `npm audit` for details.
package.json
=============
"dependencies": {
    "ajv": "^8.20.0",
}

// https://transform.tools/json-to-json-schema

Authorization: Bearer Token
OAuth2.0:
BeforeEach()
1. Generate the Token : refresh token / access token
Token API - has own end point url, some form parameters : grant_type, client_id, client_secret
response in the form of JSON, inside this json: access_token = dsafdfasewerw321432.
10 mins, 24 hrs / 1 week , immediately

test()
 2. Functional APIs:
 //get albums/ users/products
 Header : {Authorization : Bearer access_token}

 shapemyinterview login via gmail account
 https://accounts.google.com/v3/signin/accountchooser?access_type=online&client_id=526618134448-m5v5lv11nvum2gosj6vukjsmgg6a7g2m.apps.googleusercontent.com&include_granted_scopes=true&prompt=select_account&redirect_uri=https%3A%2F%2Fapi.shapemyinterview.com%2Fapi%2Fauth%2Foauth%2Fgoogle%2Fcallback&response_type=code&scope=openid+email+profile&state=6eb7265d53d0386f3c01ae8fb78f89dd71167838b58fc6638579231f54da1514&dsh=S-1238767342%3A1798129488437974&o2v=2&service=lso&flowName=GeneralOAuthFlow&opparams=%253F&continue=https%3A%2F%2Faccounts.google.com%2Fsignin%2Foauth%2Fv3%2Fconsent%3Fauthuser%3Dunknown%26part%3DAJi8hAPsmx6tyhm6nM8TvvbQ3obBa23H6zQ0ZWn-Zb_ksVLw4lj9lBHr1hniWk1rQGtPYitszNIqJohXAMIX4y_Ao6Y4DT0XJ1pCeOGBPPOMXAm1kmYjGwthmIogqiUm34iUF2OpEGQ4ONFN_-DWfuhpbvj_SKZhLcLbFaS9evCfna5nvbDtupaCH7zqNfW3uLdndAymyBg6FfvvUoMXOq50Xo6Qg8hkDXF-xlEQ_EFi-MmOqanewXzOCxlXvsrtJzxzXHre8m6DAPeGmRqTeECp4mdxghqE83gi4CXDM9gTbWhbS-oGgY6hm0gMfO41M1U7uc41fiUwlhwOLC--H57qQTZXrQzgVt-LtlMr453sKCDUkZBBbFidQkKFFKqeyDT4_sncQ4r3x3__AzrLfamsPSgStAAaV2chzcXaN3G4Mq9iQRfiVQO0t5B9oDjohHy3FPrsYmQphKCCfF0p_VCRWDObXOSSgd-XGeeWe-ULP3YU9KEj5Bs%26flowName%3DGeneralOAuthFlow%26as%3DS-1238767342%253A1798129488437974%26client_id%3D526618134448-m5v5lv11nvum2gosj6vukjsmgg6a7g2m.apps.googleusercontent.com%26requestPath%3D%252Fsignin%252Foauth%252Fv3%252Fconsent%23&app_domain=https%3A%2F%2Fapi.shapemyinterview.com


 https://developer.spotify.com/dashboard
 Create the account -> After successfull login -> Goto Dashboard -> Create App -> Provide the required information and click on the Save button, Then we will get the Client ID and Client secret
 -----------
 Redirect url / call back url
 Client ID : be29f495ebcd4f6d9ff73dcbd7ce8e07
 Client Secret: 6a44098e6f6c46868f90c0d83e7d9a17
Goto Postman:


Choose Request Type as 'POST'
end point : https://accounts.spotify.com/api/token
/*
https://developer.spotify.com/personal/documentation/web-api/tutorials/getting-started
curl -X POST "https://accounts.spotify.com/api/token" \
  -u "$CLIENT_ID:$CLIENT_SECRET" \
  -d "grant_type=client_credentials"

# Response:
# {
#   "access_token": "example-access-token",
#   "token_type": "Bearer",
#   "expires_in": 3600
# }
*/
form paratmeters: body -> w-xxx-form-urlencoded
----------------------------------
Key                 -           Value
----------------------------------
grant_type          -       client credentials
--------------------------------------
client_id           -       be29f495ebcd4f6d9ff73dcbd7ce8e07
client_secret       -       6a44098e6f6c46868f90c0d83e7d9a17
After hitting the send button in the postman tool it gives the following json resonse
 post call:
{
    "access_token": "BQD82mCH6LvSj509z2oOyyv6l-4Nt9JJWzBToSRb94rX4Kuj-ajRaBB2NFec92ngRqf31QEkH6ChefrOodvXRTxcq1w7OUanEFbfz9clPiIOzg94X9MGHGZpBwRdr2XD1hSfvGVLR_WJ",
    "token_type": "Bearer",
    "expires_in": 3600
}

===========
## API Interception

**What is API Interception?**

It means intercepting network requests and modifying
the server response.