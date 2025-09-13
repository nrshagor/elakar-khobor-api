export enum Role {
  SUPER_ADMIN = 'superAdmin',
  ADMIN = 'admin',
  EDITOR = 'editor', // Can manage all content and writers
  WRITER = 'writer', // Can create and submit articles
  PROOFREADER = 'proofreader', // Can review and approve articles
  READER = 'reader',
}
