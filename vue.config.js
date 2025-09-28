// const { defineConfig } = require('@vue/cli-service')
// module.exports = defineConfig({
//   transpileDependencies: true,
//   publicPath: './',
// lintOnSave: false
//
// })
const { defineConfig } = require('@vue/cli-service')
const webpack = require('webpack');

module.exports = defineConfig({
/*     devServer: {
    proxy: {
      '/panapi-web01': {
        target: 'https://pog.fudan.edu.cn',
        changeOrigin: true,
        pathRewrite: { '^/panapi-web01': '/panapi-web01' }
      }
    }
  }, */
  transpileDependencies: true,
  publicPath: './',
  lintOnSave: false,
  configureWebpack: {
    plugins: [
      // Work around for Buffer is undefined:
      // https://github.com/webpack/changelog-v5/issues/10
      new webpack.ProvidePlugin({
        Buffer: ['buffer', 'Buffer'],
      })

    ],
    resolve: {
      extensions: ['.ts', '.js'],
      fallback: {
        "stream": require.resolve("stream-browserify"),
        "buffer": require.resolve("buffer"),
        "path": require.resolve("path-browserify")
      }
    },
  }
})
