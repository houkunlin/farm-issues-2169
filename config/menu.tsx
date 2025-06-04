import type { Route } from "@ant-design/pro-layout/es/typing";
import type { FileRoutesByPath } from "@tanstack/react-router";
import type { FileRoutesByTo } from "@/routeTree.gen.ts";

export type IMenu = Route & {
  path: (keyof FileRoutesByPath) | (keyof FileRoutesByTo) | string;
  children?: IMenu[];
};

function defineMenus(menus: IMenu) {
  return menus;
}

export const menus = defineMenus({
  path: '/',
  // name: '欢迎',
  children: [
    {
      path: '/',
      name: 'home',
      icon: 'home'
    },
  ]
});
