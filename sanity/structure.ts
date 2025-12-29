import type {StructureResolver} from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Blog')
    .items([
      // Content
      S.listItem()
        .title('Content')
        .child(
          S.list()
            .title('Content')
            .items([
              S.documentTypeListItem('post').title('Posts'),
              S.documentTypeListItem('destination').title('Destinations'),
              S.documentTypeListItem('travelTip').title('Travel Tips'),
            ])
        ),
      S.divider(),
      // Organization
      S.listItem()
        .title('Organization')
        .child(
          S.list()
            .title('Organization')
            .items([
              S.documentTypeListItem('category').title('Categories'),
              S.documentTypeListItem('author').title('Authors'),
            ])
        ),
      S.divider(),
      // Settings
      S.documentTypeListItem('settings').title('Settings'),
      S.divider(),
      // Other types
      ...S.documentTypeListItems().filter(
        (item) => item.getId() && !['post', 'category', 'author', 'destination', 'travelTip', 'settings'].includes(item.getId()!),
      ),
    ])
