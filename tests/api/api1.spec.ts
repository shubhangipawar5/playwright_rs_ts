import {test, expect,type APIResponse } from '@playwright/test';

// /https://automationpanda.com/tag/api/
// /https://dev.to/mdmoeenajazkhan/api-testing-demo-site-1ef5


let apiurl = 'https://automationexercise.com';
let apiurl1 = 'https://reqres.in/api';


test('get all product list', async({request})=>{
     const response = await request.get(`${apiurl}/api/productsList`)
     const responsData = await response.json();
await expect(responsData.responseCode).toEqual(200)
     console.log(responsData.products[0])
     console.log(responsData)
})

test('reqress api get', async({request})=>{

     const response = await request.get('https://reqres.in/api/users?page=2')
     const respodata = await response.json()
   console.log(respodata)
     
})


test('Reqres POST', async ({ request }) => {
  const response = await request.post(`${apiurl1}/users`, {
    headers: {
      'Content-Type': 'application/json',
    },
    data: {
      name: 'Anushree',
      job: 'Pawar',
    },
  });

  console.log(response.status());
  console.log(await response.json());
});

test('get single user', async({request})=>{

     const response = await request.get('https://reqres.in/api/users/5')
     const respodata = await response.json()
   console.log(respodata)
     
})

test('Reqres PUT', async ({ request }) => {
  const response = await request.put(`${apiurl1}/users/5`, {
    headers: {
      'Content-Type': 'application/json',
    },
    data: {
      name: 'Anushree',
      job: 'Pawar',
    },
  });

  console.log(response.status());
  console.log(await response.json());
});

test('delete single user', async ({ request }) => {
  const response = await request.delete('https://reqres.in/api/users/5');

  console.log('Status:', response.status());
  expect(response.status()).toBe(204);
});

test('Reqres login', async ({ request }) => {
  const response = await request.post('https://reqres.in/api/login', {
    headers: {
      'Content-Type': 'application/json',
    },
    data: {
      email: 'eve.holt@reqres.in',
      password: 'cityslicka',
    },
  });

  expect(response.status()).toBe(200);

  const responseData = await response.json();
  console.log('token:',responseData.token);
  console.log(responseData);
  expect(responseData.token).toBeTruthy();
});


test.skip('Reqres register with Bearer token', async ({ request }) => {
  const token = process.env.API_TOKEN;
  if (!token) throw new Error('API_TOKEN is not set');

  const response = await request.post('https://reqres.in/api/register', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: {
      email: 'sydney@fife',
      password: 'your-password',
    },
  });

  console.log(response.status(), await response.text());
});

test.skip('API with Basic Authorization', async ({ request }) => {
  const username: string = process.env.API_USERNAME ?? '';
  const password: string = process.env.API_PASSWORD ?? '';

  if (!username || !password) {
    throw new Error('API_USERNAME and API_PASSWORD are required');
  }

  const credentials: string = `${username}:${password}`;
  const base64: string = Buffer.from(credentials).toString('base64');

  const response : APIResponse = await request.get(      //here we have to imort ApiResponse type above from test liabrary
    'https://api.example.com/dashboard',
    {
      headers: {
        Authorization: `Basic ${base64}`,
      },
    }
  );

  const responseBody: any = await response.json();
  console.log(responseBody);

  expect(response.status()).toBe(200);
});