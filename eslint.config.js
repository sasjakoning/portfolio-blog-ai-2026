import antfu from '@antfu/eslint-config'

// https://github.com/antfu/eslint-config?tab=readme-ov-file
export default antfu(
  {
    vue: true,
    typescript: true,
  },
  {
    files: ['**/*.vue'],
    rules: {
      'vue/block-order': ['error', {
        order: [['template', 'script', 'style']],
      }],
      'vue/html-indent': ['error', 'tab'],
      'vue/script-indent': ['error', 'tab'],
      '@stylistic/indent': ['error', 'tab'],
      '@stylistic/no-tabs': ['error', { allowIndentationTabs: true }],
      'style/indent': 'off', // disable the base indent rule
      'antfu/top-level-function': 'off',
      'vue/prefer-separate-static-class': 'off',
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@stylistic/indent': ['error', 'tab'],
      '@stylistic/no-tabs': ['error', { allowIndentationTabs: true }],
      'style/indent': 'off',
      'node/prefer-global/process': 'off',
      'node/prefer-global/buffer': 'off',
    },
  },
)
