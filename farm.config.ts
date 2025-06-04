import { defineConfig } from '@farmfe/core';
// import farmPostcssPlugin from '@farmfe/js-plugin-postcss';
import farmLessPlugin from '@farmfe/js-plugin-less';
import farmJsPluginSvgr from '@farmfe/js-plugin-svgr';
import strip from '@farmfe/plugin-strip';
import * as path from 'node:path';
import { TanStackRouterVite } from '@tanstack/router-plugin/vite';
import antdLess from './antd-less';

export default defineConfig({
  compilation: {
    input: {
      // 可以配置相对或者绝对路径
      index: './src/index.html'
    },
    output: {
      path: 'dist',
      // publicPath: process.env.NODE_ENV === 'production' ? 'https://cdn.com' : '/'
      publicPath: '/',
      targetEnv: 'browser',
      filename: 'static/[ext]/[name]_[hash].[ext]',
      assetsFilename: 'images/[name].[ext]'
    },
    resolve: {
      alias: {
        "@/": path.join(process.cwd(), "src"),
      },
    },
    external: ["node:fs"],
    sourcemap: process.env.NODE_ENV === 'development' ? 'all' : false,
    // define: {
    //   SYSTEM_CONTEXT_PATH: process.env.FARM_SYSTEM_CONTEXT_PATH,
    // },
  },
  // Dev Server 相关配置
  server: {
    port: 9000,
    proxy: {
      '/api/': {
        // 要代理的地址
        target: 'http://127.0.0.1:8081',
        changeOrigin: true,
        pathRewrite: { '^': '' },
      },
      '/system/': {
        target: 'http://127.0.0.1:8081',
        changeOrigin: true,
        pathRewrite: { '^': '' },
      },
    }
  },
  // 配置环境变量加载路径
  envDir: 'env',
  // 插件配置
  plugins: [
    [
      '@farmfe/plugin-react',
      {
        refresh: process.env.NODE_ENV === 'development',
        development: process.env.NODE_ENV === 'development',
        runtime: "automatic",
        // importSource: "@emotion/react",
      }
    ],
    ['@farmfe/plugin-sass', {
      sourceMap: true, // bool
      sourceMapIncludeSources: true, // bool
      alertAscii: true, // bool
      alertColor: true, // bool
      charset: true, // bool
      quietDeps: true, // bool
      verbose: false, // bool
      style: 'expanded',// 'expanded' | 'compressed' // output code style
    }],
    farmLessPlugin({
      lessOptions: {
        modifyVars: antdLess.v5Vars,
      }
    }),
    // farmPostcssPlugin(),
    // 集成 svgr。SVGR 是一个用于将 SVG 转换为 React 组件的工具，Farm 提供了 Js 插件来支持 SVGR
    farmJsPluginSvgr({
      svgrOptions: {
        // loadPaths: [path.resolve(process.cwd())],
      },
      filters: {
        resolvedPaths: ['src/.*/.*\\.svg$'],
      },
    }),
    process.env.NODE_ENV === 'production' ?
      strip({
        // 插件选项
        functions: ['console.*', 'assert.*'],
        labels: ['unittest']
      }) : undefined,
    // '@farmfe/plugin-react-components',
    // AutoImport({
    //   /** 选项在此 */
    // }),
  ],
  vitePlugins: [
    TanStackRouterVite({
      target: 'react',
      routesDirectory: 'src/routes/',
      autoCodeSplitting: false,
    }),
  ]
});
