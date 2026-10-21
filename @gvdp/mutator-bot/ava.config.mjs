export default {
  files: ['src/**/*.test\\.ts'],
  typescript: {
    rewritePaths: {
      'src/': 'dist-test/src/',
    },
    compile: 'tsc',
  },
  failFast: false,
};
