import type { ChatCompletionRequest, ChatCompletionResponse, EmbeddingRequest, EmbeddingResponse } from './types'

const BASE_URL = process.env.NEURAL_API_BASE_URL || 'https://api.neuraldocs.ai'

class NeuralDocsClient {
  private apiKey: string

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  private async request<T>(path: string, body: object): Promise<T> {
    const res = await fetch(`${BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': this.apiKey,
      },
      body: JSON.stringify(body),
    })

    if (!res.ok) {
      const error = await res.json().catch(() => ({ error: 'Unknown error' }))
      throw new NeuralDocsError(res.status, error.error || 'Request failed')
    }

    return res.json()
  }

  async createMessage(req: ChatCompletionRequest): Promise<ChatCompletionResponse> {
    return this.request('/v1/messages', req)
  }

  async createEmbedding(req: EmbeddingRequest): Promise<EmbeddingResponse> {
    return this.request('/v1/embeddings', req)
  }

  async *streamMessage(req: ChatCompletionRequest): AsyncGenerator<string> {
    const res = await fetch(`${BASE_URL}/v1/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': this.apiKey,
      },
      body: JSON.stringify({ ...req, stream: true }),
    })

    if (!res.ok || !res.body) {
      throw new NeuralDocsError(res.status, 'Streaming failed')
    }

    const reader = res.body.getReader()
    const decoder = new TextDecoder()

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      const lines = decoder.decode(value).split('\n')
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6)
          if (data === '[DONE]') return
          try {
            const parsed = JSON.parse(data)
            if (parsed.delta?.text) yield parsed.delta.text
          } catch {
            // skip malformed lines
          }
        }
      }
    }
  }
}

export class NeuralDocsError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.name = 'NeuralDocsError'
    this.status = status
  }
}

export function createClient(apiKey?: string) {
  const key = apiKey || process.env.NEURAL_API_KEY
  if (!key) throw new Error('NEURAL_API_KEY is required')
  return new NeuralDocsClient(key)
}

export default NeuralDocsClient
