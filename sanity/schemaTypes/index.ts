import { type SchemaTypeDefinition } from 'sanity'

import {blockContentType} from './blockContentType'
import {categoryType} from './categoryType'
import {postType} from './postType'
import {authorType} from './authorType'
import {destinationType} from './destinationType'
import {travelTipType} from './travelTipType'
import {settingsType} from './settingsType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blockContentType,
    categoryType,
    postType,
    authorType,
    destinationType,
    travelTipType,
    settingsType,
  ],
}
