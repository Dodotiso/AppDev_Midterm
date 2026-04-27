const BASE_URL = 'http://10.25.144.28:8000/api'; // change to your backend IP

const options = {
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
};

interface AuthCredentials {
  username: string;
  password: string;
}

export async function authLogin({ username, password }: AuthCredentials) {
  const response = await fetch(BASE_URL + '/login', {
    method: 'POST',
    ...options,
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  if (response.ok) {
    return data;
  } else {
    throw new Error(data.message || 'Login failed');
  }
}

export async function authRegister({ username, password }: AuthCredentials) {
  const response = await fetch(BASE_URL + '/register', {
    method: 'POST',
    ...options,
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  if (response.ok) {
    return data;
  } else {
    throw new Error(data.message || 'Registration failed');
  }
}