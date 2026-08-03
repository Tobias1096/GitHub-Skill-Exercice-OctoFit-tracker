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
  const response = await fetch(resolveApiUrl(resource))

  if (!response.ok) {
    throw new Error(`${resource} request failed with ${response.status}`)
  }

  return normalizeCollectionResponse(await response.json())
}
