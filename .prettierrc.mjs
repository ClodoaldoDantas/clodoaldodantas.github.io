/** @type {import('prettier').Config} */
export default {
  singleQuote: true,
  trailingComma: 'none',
  semi: false,
  plugins: ['prettier-plugin-astro'],
  overrides: [
    {
      files: '*.astro',
      options: {
        parser: 'astro'
      }
    }
  ]
}
