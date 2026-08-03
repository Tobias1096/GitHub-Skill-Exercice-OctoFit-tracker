const codespaceName = import.meta.env.VITE_CODESPACE_NAME

export const apiBaseUrl = codespaceName
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api`
  : 'http://localhost:8000/api'

export function buildApiUrl(resource) {
  return `${apiBaseUrl}/${resource}/`
}

export function resolveApiUrl(resourceOrUrl) {
  return resourceOrUrl.startsWith('http') ? resourceOrUrl : buildApiUrl(resourceOrUrl)
}

export function normalizeCollectionResponse(payload) {
  if (Array.isArray(payload)) {
    return payload
  }

  const collectionKeys = ['results', 'data', 'items', 'docs']
  const collection = collectionKeys.map((key) => payload?.[key]).find(Array.isArray)

  return collection ?? []
}

export async function fetchCollection(resource) {
  const apiUrl = resolveApiUrl(resource)
  const response = await fetch(apiUrl)

  if (!response.ok) {
    let message = `Request failed with ${response.status}`

    try {
      const payload = await response.json()
      message = payload.error ?? message
    } catch {
      message = response.statusText || message
    }

    throw new Error(`${message}: ${apiUrl}`)
  }

  return normalizeCollectionResponse(await response.json())
}
