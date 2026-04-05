import { QueryClient } from '@tanstack/query-core'
import { atomWithLazy } from 'jotai/utils'

export const queryClientAtom = atomWithLazy(() => new QueryClient())

if (process.env.NODE_ENV !== 'production') {
  queryClientAtom.debugPrivate = true
}
