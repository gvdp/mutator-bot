export default {
  files: ['src/**/*.test\\.ts'],
  typescript: {
    rewritePaths: {
      'src/': 'dist/',
    },
    compile: 'tsc',
  },
  failFast: false,
};
