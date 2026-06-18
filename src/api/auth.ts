import client from './client'

export async function register(email: string, password: string): Promise<string> {
  await client.post('/auth/register', { email, password })
  return login(email, password)
}

export async function login(email: string, password: string): Promise<string> {
  const { data } = await client.post<{ token: string }>('/auth/login', { email, password })
  return data.token
}
