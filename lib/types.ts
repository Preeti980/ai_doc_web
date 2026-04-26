export interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export interface ChatCompletionRequest {
  model: string
  messages: Message[]
  max_tokens?: number
  temperature?: number
  stream?: boolean
  system?: string
}

export interface ChatCompletionResponse {
  id: string
  type: 'message'
  role: 'assistant'
  content: Array<{ type: 'text'; text: string }>
  model: string
  stop_reason: string
  usage: {
    input_tokens: number
    output_tokens: number
  }
}

export interface EmbeddingRequest {
  model: string
  input: string | string[]
}

export interface EmbeddingResponse {
  object: 'list'
  data: Array<{
    object: 'embedding'
    index: number
    embedding: number[]
  }>
  model: string
  usage: {
    prompt_tokens: number
    total_tokens: number
  }
}

export const MODELS = {
  NEURAL_3_OPUS: 'neural-3-opus',
  NEURAL_3_TURBO: 'neural-3-turbo',
  NEURAL_3_HAIKU: 'neural-3-haiku',
  NEURAL_EMBED_V2: 'neural-embed-v2',
} as const

export type ModelId = typeof MODELS[keyof typeof MODELS]
