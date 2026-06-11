export type ServiceCategory =
  | 'Haircuts'
  | 'Beard & Shave'
  | 'Combos'
  | 'Kids'
  | 'Extras'

export interface Service {
  id: string
  category: ServiceCategory
  name: string
  description: string
  duration: string
  price: number
  popular?: boolean
}
