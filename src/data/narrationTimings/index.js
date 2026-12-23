import camillesGreatVacation from './camilles-great-vacation.json'
import camillesGreatBigAdventure from './camilles-great-big-wonderful-adventure.json'

const TIMINGS_BY_STORY = {
  'camilles-great-vacation': camillesGreatVacation,
  'camilles-great-big-wonderful-adventure': camillesGreatBigAdventure,
}

export function narrationTimingsFor(storyId) {
  return TIMINGS_BY_STORY[storyId] ?? null
}
