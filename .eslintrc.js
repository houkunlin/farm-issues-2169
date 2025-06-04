module.exports = {
  globals: {
    page: true,
    REACT_APP_ENV: true,
  },
  // https://github.com/hongfaqiu/umijs4-with-antd5-tailwindcss/blob/main/.eslintrc.js
  // plugins: ["tailwindcss"],
  rules: {
    // 安全禁用 'React' must be in scope when using JSX 警告
    'react/react-in-jsx-scope': 'off',
    'react/jsx-uses-react': 'off',
    //   "tailwindcss/no-custom-classname": "off",
    //   "@typescript-eslint/no-unused-expressions": "off",
    //   "@typescript-eslint/ban-types": "off",
  },
  // settings: {
  //   tailwindcss: {
  //     callees: ["cn"]
  //   }
  // }
};
