const path = require('path');
const webpack = require('webpack');

module.exports = {
  entry: './src/d3Visualization.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].js',
    publicPath: 'http://localhost:3001/',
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
    new webpack.container.ModuleFederationPlugin({
      name: 'd3Remote',
      filename: 'remoteEntry.js',
      exposes: {
        './d3Visualization': './src/d3Visualization.js'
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
    port: 3001,
    hot: false,
    liveReload: false,
    static: {
      directory: path.join(__dirname, 'dist')
    },
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization'
    },
    setupMiddlewares: (middlewares, devServer) => {
      if (!devServer) {
        throw new Error('webpack-dev-server is not defined');
      }

      // Add health check endpoint
      devServer.app.get('/health', (req, res) => {
        res.json({ status: 'ok', message: 'D3 Remote is running' });
      });

      return middlewares;
    }
  },
  resolve: {
    extensions: ['.js']
  }
};
