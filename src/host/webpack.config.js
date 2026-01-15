const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js',
    publicPath: 'auto',
    clean: true
  },
  mode: process.env.NODE_ENV || 'development',
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env']
          }
        }
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html',
      title: 'D3 Module Federation Host'
    }),
    new webpack.container.ModuleFederationPlugin({
      name: 'd3Host',
      remotes: {
        d3Remote: 'd3Remote@http://localhost:3001/remoteEntry.js'
      },
      shared: {
        d3: {
          singleton: true,
          requiredVersion: '^7.8.5'
        }
      }
    })
  ],
  devServer: {
    port: 3000,
    hot: true,
    open: true,
    historyApiFallback: true,
    static: {
      directory: path.join(__dirname, 'public')
    }
  },
  resolve: {
    extensions: ['.js']
  }
};
