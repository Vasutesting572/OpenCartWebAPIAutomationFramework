/* 
import { test as baseTest, expect } from '@playwright/test';
import { ApiHelper } from '../api/ApiHelper';

// Define types for API fixtures
type ApiFixtures = {
    apiHelper: ApiHelper;
};

// Create custom API fixture
export const test = baseTest.extend<ApiFixtures>({

    apiHelper: async ({ request }, use) => {

        const baseURL = process.env.API_BASE_URL;

        if (!baseURL) {
            throw new Error('API_BASE_URL is not defined in environment variables');
        }

        const apiHelper = new ApiHelper(request, baseURL);

        await use(apiHelper);
    }
});

export { expect }; */

import {test as baseTest} from '@playwright/test';
import { ApiHelper } from '../api/ApiHelper';

// define types for API fixtures:
type ApiFixtures = {
    apiHelper : ApiHelper
}

export let test = baseTest.extend<ApiFixtures>({
    apiHelper : async ({request}, use) => {
        let apiHelper = new ApiHelper(request, process.env.API_BASE_URL!);
        await use(apiHelper);
    }
})

export { expect } from '@playwright/test';