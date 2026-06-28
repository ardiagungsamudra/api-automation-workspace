import { test, expect } from '@playwright/test';

// Kita kelompokkan test case menggunakan test.describe
test.describe('ReqRes API Automation - User Management', () => {
  
  const BASE_URL = 'https://reqres.in/api';
  // Skenario Positive: GET Request untuk mengambil data user
  test('[Positif] - Harus berhasil mengambil data user tunggal', async ({ request }) => {
    // Menembak endpoint API
    const response = await request.get(`${BASE_URL}/users/2`,{
        headers: {
            'x-api-key': 'free_user_3EUifmJIeCCBQyB7MzaCdnKrw5V',
            'Accept': 'application/json'
        }
        });
    
    // 1. Assertion untuk HTTP Status Code (Pasti kamu sudah familier)
    expect(response.status()).toBe(200);

    // 2. Parsing response body menjadi JSON
    const responseBody = await response.json();
    
    // 3. Assertion terhadap konten data di dalam JSON body
    expect(responseBody.data.id).toBe(2);
    expect(responseBody.data.email).toBe('janet.weaver@reqres.in');
    expect(responseBody.data.first_name).toBe('Janet');
  });
  // Skenario Negative: GET Request dengan ID yang tidak ada
  test('[Negatif] - Harus mengembalikan 404 ketika user ID tidak ditemukan', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/23423`,{
        headers: {
            'x-api-key': 'free_user_3EUifmJIeCCBQyB7MzaCdnKrw5V',
            'Accept': 'application/json'
        }
        });
    
    // Memastikan sistem mengembalikan status 404 Not Found
    expect(response.status()).toBe(404);
  });
});