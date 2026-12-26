import { API_BASE } from '../config/constants'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    return response.json()
  }

  return response.text()
}

export const api = {
  get(path) {
    return request(path)
  },
  post(path, data) {
    return request(path, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },
}
