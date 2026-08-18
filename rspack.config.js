const path = require('path');
const rspack = require('@rspack/core');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';

  return {
    entry: './src/main.jsx',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProduction ? '[name].[contenthash].js' : 'bundle.js',
      clean: true,
    },
    resolve: {
      extensions: ['.js', '.jsx', '.css'],
    },
    module: {
      rules: [
        {
          test: /\.jsx$/,
          use: {
            loader: 'builtin:swc-loader',
            options: {
              jsc: {
                parser: { syntax: 'ecmascript', jsx: true },
                transform: { react: { runtime: 'automatic' } },
              },
            },
          },
          type: 'javascript/auto',
        },
        {
          test: /\.css$/,
          type: 'css',
        },
      ],
    },
    plugins: [
      new rspack.HtmlRspackPlugin({
        template: './public/index.html',
      }),
    ],
    devServer: {
      port: 2560,
      hot: true,
      open: true,
    },
  };
};
