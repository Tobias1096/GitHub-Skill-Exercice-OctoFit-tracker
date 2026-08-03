import { useEffect, useState } from 'react'
import { buildApiUrl, fetchCollection } from '../api'

function formatValue(value) {
  if (Array.isArray(value)) {
    return value.join(', ')
  }

  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(value))
  }

  return String(value)
}

function CollectionPage({ resource, endpoint, title, description, fields }) {
  const apiEndpoint = endpoint ?? buildApiUrl(resource)
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadItems() {
      try {
        const collection = await fetchCollection(apiEndpoint)

        if (isMounted) {
          setItems(collection)
          setStatus('ready')
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.message)
          setStatus('error')
        }
      }
    }

    loadItems()

    return () => {
      isMounted = false
    }
  }, [apiEndpoint])

  return (
    <section className="resource-view" aria-labelledby={`${resource}-title`}>
      <div className="resource-heading">
        <div>
          <p className="eyebrow">OctoFit Data Tier</p>
          <h1 id={`${resource}-title`}>{title}</h1>
          <p>{description}</p>
        </div>
        <code>{apiEndpoint}</code>
      </div>

      {status === 'loading' && <p className="status-message">Loading {title.toLowerCase()}...</p>}
      {status === 'error' && <p className="status-message error">{error}</p>}
      {status === 'ready' && items.length === 0 && <p className="status-message">No records returned.</p>}

      {status === 'ready' && items.length > 0 && (
        <div className="resource-grid">
          {items.map((item) => (
            <article className="resource-card" key={item._id ?? item.id ?? JSON.stringify(item)}>
              {fields.map((field) => (
                <div className="field-row" key={field.key}>
                  <span>{field.label}</span>
                  <strong>{formatValue(item[field.key] ?? 'Not provided')}</strong>
                </div>
              ))}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default CollectionPage
