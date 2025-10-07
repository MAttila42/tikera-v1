import antfu from '@antfu/eslint-config'

export default antfu({
  react: true,
  unocss: true,
  jsx: true,
  rules: {
    'react/no-array-index-key': 'off',
  },
})
