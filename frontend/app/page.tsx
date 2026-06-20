"use client"

import { useEffect, useState } from 'react'

interface HealthData {
  status: string
  database: string
  kafka: string
  elasticsearch: string
}

export default function Home() {
  const [data, setData] = useState<HealthData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchHealth = async () => {
    setLoading(true)
    setError(null)
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'
      const res = await fetch(`${apiUrl}/api/health`)
      if (!res.ok) {
        throw new Error(`Failed to fetch status: ${res.statusText}`)
      }
      const json = await res.json()
      setData(json)
    } catch (err: any) {
      setError(err.message || 'Could not connect to Spring Boot backend.')
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchHealth()
  }, [])

  const getStatusBadge = (statusStr: string | undefined) => {
    if (loading) {
      return (
        <span className="badge checking">
          <span className="badge-dot" /> Checking
        </span>
      )
    }
    if (!statusStr) {
      return (
        <span className="badge disconnected">
          <span className="badge-dot" /> Unknown
        </span>
      )
    }
    if (statusStr.includes("CONNECTED") || statusStr.includes("ACTIVE")) {
      return (
        <span className="badge connected">
          <span className="badge-dot" /> Connected
        </span>
      )
    }
    return (
      <span className="badge disconnected" title={statusStr}>
        <span className="badge-dot" /> Disconnected
      </span>
    )
  }

  return (
    <main>
      <section className="hero">
        <h1>Full-Stack Infrastructure Status</h1>
        <p>
          Verify status connectivity from the Next.js frontend to the Spring Boot backend
          and check integration with databases and event brokers.
        </p>
      </section>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
        <button className="refresh-button" onClick={fetchHealth} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh Status'}
        </button>
      </div>

      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          color: '#f87171',
          padding: '1rem',
          borderRadius: '12px',
          textAlign: 'center',
          maxWidth: '600px',
          margin: '0 auto 1.5rem auto'
        }}>
          <strong>Backend Error: </strong> {error}
        </div>
      )}

      <div className="grid">
        {/* Database Status Card */}
        <div className="card db-card">
          <div className="card-header">
            <h3 className="card-title">PostgreSQL Database</h3>
            {getStatusBadge(data?.database)}
          </div>
          <div className="card-body">
            <p>
              Stores relational application schemas. Uses Spring Data JPA to connect, persist, and retrieve schemas.
            </p>
            <div className="tech-tags">
              <span className="tech-tag">Port: 5432</span>
              <span className="tech-tag">Spring Data JPA</span>
            </div>
          </div>
        </div>

        {/* Kafka Broker Status Card */}
        <div className="card kafka-card">
          <div className="card-header">
            <h3 className="card-title">Apache Kafka</h3>
            {getStatusBadge(data?.kafka)}
          </div>
          <div className="card-body">
            <p>
              Distributed event-streaming broker. Backend has Spring Kafka listener configurations ready for event ingestion.
            </p>
            <div className="tech-tags">
              <span className="tech-tag">Port: 9092</span>
              <span className="tech-tag">Zookeeper: 2181</span>
            </div>
          </div>
        </div>

        {/* Elasticsearch Status Card */}
        <div className="card es-card">
          <div className="card-header">
            <h3 className="card-title">Elasticsearch & Kibana</h3>
            {getStatusBadge(data?.elasticsearch)}
          </div>
          <div className="card-body">
            <p>
              Search & analytics engine. View dashboards, query metrics, and explore indices in Kibana interface.
            </p>
            <div className="tech-tags">
              <span className="tech-tag">ES Port: 9200</span>
              <span className="tech-tag">Kibana Port: 5601</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
