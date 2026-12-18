const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false,
  chainWebpack(config) {
    // Vue CLI's Babel plugin uses Babel 7; configure the Babel 8 loader directly.
    config.module.rule('js')
      .test(/\.m?jsx?$/)
      .exclude.add(/node_modules[\\/]core-js[\\/]/).end()
      .use('babel-loader')
      .loader(require.resolve('babel-loader'))
  },
})
