const { defineConfig } = require("@vue/cli-service");
const { container } = require("webpack");
const { ModuleFederationPlugin } = container;

const publicPath = process.env.VUE_APP_PUBLIC_PATH || "http://127.0.0.1:5003/";
const devHost = process.env.VUE_APP_DEV_HOST || "127.0.0.1";
const devPort = Number(process.env.VUE_APP_DEV_PORT || 5003);

module.exports = defineConfig({
  transpileDependencies: true,
  publicPath,
  configureWebpack: {
    output: {
      uniqueName: "mfe_kost_v2",
    },
    optimization: {
      splitChunks: false,
    },
    plugins: [
      new ModuleFederationPlugin({
        name: "kost",
        filename: "remoteEntry.js",
        exposes: {
          "./KostApp": "./src/exposes/KostApp.vue",
        },
        shared: {
          vue: {
            singleton: true,
            requiredVersion: "^3.2.13",
          },
        },
      }),
    ],
  },
  devServer: {
    host: devHost,
    port: devPort,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
});
