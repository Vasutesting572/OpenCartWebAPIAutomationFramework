import {test, expect} from '../../src/fixtures/apifixtures';

let tokenId:string;

test.beforeEach('generate the token', async ({ request } ) => {
    let creds = {
        username:'admin',
        password: 'password123'
    };
    let authResonse = await request.post('https://restful-booker.herokuapp.com/auth', {
        headers:{ 'Content-Type': 'application/json'},
        data:creds
    })
    expect( authResonse.status()).toBe(200);
    let jsonResponse = await authResonse.json();
    console.log('Auth API Response : '+jsonResponse);
    tokenId = jsonResponse.token;
    console.log('token ---> ', tokenId);
})

test('@regression booking CRUD with token ', async ({request}) =>{

    //1 . Create a new booking : Post - no token needed:
    let bookingResonse = await request.post('https://restful-booker.herokuapp.com/booking', {
        headers:{ 'Content-Type': 'application/json'},
        data: {
            "firstname" : "Jim",
            "lastname" : "Brown",
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : {
            "checkin" : "2018-01-01",
            "checkout" : "2019-01-01"
            },
            "additionalneeds" : "Breakfast"
            }
    });
    expect(bookingResonse.status()).toBe(200);
    let bookingJson = await bookingResonse.json();
    let bookingId = bookingJson.bookingid;
    console.log('Booking Id : ', bookingId);

    // 2. Update a booking by booking id : needs token
    let updatedResonse = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingId}`,{
        headers: {Cookie : `token=${tokenId}`},
        data: {
            "firstname" : "Jim",
            "lastname" : "Brown",
            "totalprice" : 121,
            "depositpaid" : true,
            "bookingdates" : {
            "checkin" : "2018-01-01",
            "checkout" : "2019-01-01"
            },
            "additionalneeds" : "Lunch"
            }
    })
    expect(updatedResonse.status()).toBe(200);
    let updatedJson = await updatedResonse.json();
    expect(updatedJson.totalprice).toBe(121);
    expect(updatedJson.additionalneeds).toBe('Lunch');

    //3. Delete a booking by booking id : needs token
    let deletedResponse =  await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingId}`,{
         headers: {
            Cookie : `token=${tokenId}`
        }
    })
    expect(deletedResponse.status()).toBe(201);
})