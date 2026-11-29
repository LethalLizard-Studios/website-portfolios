// Game details come from the studio's project list (projects.js), so both
// portfolios stay in sync. Only Sarah's part is written here.
import { projects } from './projects.js'

const parts = [
  { id: 'night-watch', part: 'I helped on the game and made its capsule art.' },
  { id: 'bubble-away', part: 'I helped on the game and made its capsule art and calico kitten art.' },
  { id: 'anti-capytalist', part: 'I helped on the game and made its capsule art.' },
]

export const gameJams = parts
  .map(({ id, part }) => {
    const game = projects.find((project) => project.id === id)
    return game && { ...game, part }
  })
  .filter(Boolean)
