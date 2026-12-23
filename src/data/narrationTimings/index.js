import potatosBigAdventure from './potatos-big-adventure.json'
import camillesGreatVacation from './camilles-great-vacation.json'
import camillesGreatBigAdventure from './camilles-great-big-wonderful-adventure.json'
import theMelodyDoorway from './the-melody-doorway.json'

const TIMINGS_BY_STORY = {
  'potatos-big-adventure': potatosBigAdventure,
  'camilles-great-vacation': camillesGreatVacation,
  'camilles-great-big-wonderful-adventure': camillesGreatBigAdventure,
  'the-melody-doorway': theMelodyDoorway,
}

export function narrationTimingsFor(storyId) {
  return TIMINGS_BY_STORY[storyId] ?? null
}
