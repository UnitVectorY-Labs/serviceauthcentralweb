module.exports = {
  sourceType: 'unambiguous',
  presets: [
    ['@babel/preset-env', { modules: false }],
  ],
  plugins: [
    ['babel-plugin-polyfill-corejs3', { method: 'usage-global', version: '3.51' }],
  ],
}
