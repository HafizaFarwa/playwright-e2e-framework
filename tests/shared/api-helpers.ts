import { APIResponse, expect } from '@playwright/test';

export class ApiHelpers {

    static async validateResponseStatus(response: APIResponse, expectedStatus: number) {
        expect(response.status()).toBe(expectedStatus);
    }

    static async validateResponseBody(response: APIResponse, expectedKey: string, expectedValue: unknown) {
        const body = await response.json();
        expect(body[expectedKey]).toBe(expectedValue);
    }

    static async validateResponseContains(response: APIResponse, expectedKey: string) {
        const body = await response.json();
        expect(body).toHaveProperty(expectedKey);
    }
}
