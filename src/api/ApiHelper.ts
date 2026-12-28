/* 
import { APIRequestContext } from "@playwright/test";

export class ApiHelper {

    private readonly request: APIRequestContext;
    private readonly baseURL: string;

    constructor(request: APIRequestContext, baseURL: string) {
        this.request = request;
        this.baseURL = baseURL.replace(/\/$/, "");
    }

    // Common response handler
    private async handleResponse(response: any) {

        const contentType = response.headers()["content-type"] || "";

        let body;

        if (contentType.includes("application/json")) {
            body = await response.json();
        } else {
            body = await response.text();
        }

        return {
            status: response.status(),
            statusText: response.statusText(),
            body
        };
    }

    // GET call
    async get(endPoint: string, headers?: Record<string, string>) {

        const response = await this.request.get(
            `${this.baseURL}${endPoint}`,
            { headers }
        );

        return await this.handleResponse(response);
    }

    // POST call
    async post(
        endPoint: string,
        data: object,
        headers?: Record<string, string>
    ) {

        const response = await this.request.post(
            `${this.baseURL}${endPoint}`,
            {
                headers,
                data
            }
        );

        return await this.handleResponse(response);
    }

    // PUT call
    async put(
        endPoint: string,
        data: object,
        headers?: Record<string, string>
    ) {

        const response = await this.request.put(
            `${this.baseURL}${endPoint}`,
            {
                headers,
                data
            }
        );

        return await this.handleResponse(response);
    }

    // DELETE call
    async delete(
        endPoint: string,
        headers?: Record<string, string>
    ) {

        const response = await this.request.delete(
            `${this.baseURL}${endPoint}`,
            { headers }
        );

        return await this.handleResponse(response);
    }
} */

import { APIRequestContext } from "@playwright/test";
export class ApiHelper{
    private readonly request:APIRequestContext;
    private readonly baseURL:string;
    constructor(request: APIRequestContext, baseURL:string){
        this.request = request;
        this.baseURL = baseURL;
    }

    // Helper mehtods

    // GET call
    async get(endPoint: string, headers?: Record<string, string>) {
        let response = await this.request.get(`${this.baseURL}${endPoint}`, {
            headers: headers
        });
        console.log('--------------------GET API CALL------------------------------');
        console.log(await response.json(), response.status(), response.statusText());
        console.log('--------------------------------------------------------------');
        return {
            status: response.status(),
            body: await response.json()
        }
    }
    // POST Call
async post(endPoint:string, data:object, headers?:Record<string, string>){
    let response = await this.request.post(`${this.baseURL}${endPoint}`,{
        headers:headers,
        data:data
    });
    console.log('--------------------POST API CALL------------------------------');
    console.log(await response.json(), response.status(), response.statusText());
    console.log('--------------------------------------------------------------');
    return {
        status : response.status(),
        body : await response.json()
    }
}
    // PUT Call
    async put(endPoint:string, data:object, headers?:Record<string, string>){
    
    let response = await this.request.put(`${this.baseURL}${endPoint}`,{
        headers:headers,
        data:data
    });
    console.log('--------------------PUT API CALL------------------------------');
    console.log(await response.json(), response.status(), response.statusText());
    console.log('--------------------------------------------------------------');
    return {
        status : response.status(),
        body : await response.json()
    }
}

    //DELETE Call
        async delete(endPoint:string, headers?:Record<string, string>){
        let response = await this.request.delete(`${this.baseURL}${endPoint}`,{
        headers:headers,
    });
    console.log('--------------------DELETE API CALL------------------------------');
    console.log(response.status(), response.statusText());
    console.log('--------------------------------------------------------------');
    return {
        status : response.status()
    }
}
}