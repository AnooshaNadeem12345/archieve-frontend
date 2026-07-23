export interface User {
  id: string
  email: string
  name: string
  created_at: string
}

export interface Item {
  id: number
  title: string
  description: string | null
  file_url: string
  file_type: string
  category: string | null
  tags: string[]
  uploader: User
  collections?: Collection[]
  created_at: string
  updated_at: string
}

export interface Collection {
  id: number
  name: string
  description: string | null
  owner: User
  created_at: string
  updated_at: string
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    total: number
    per_page: number
    current_page: number
    last_page: number
  }
  links: {
    first: string | null
    last: string | null
    prev: string | null
    next: string | null
  }
}

export interface ItemResponse {
  data: Item
}
