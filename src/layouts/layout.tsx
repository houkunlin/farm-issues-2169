import { GithubFilled, InfoCircleFilled, LogoutOutlined, QuestionCircleFilled } from '@ant-design/icons';
import type { ProSettings } from '@ant-design/pro-components';
import { ProLayout, SettingDrawer } from '@ant-design/pro-components';
import { Dropdown } from 'antd';
import { useMemo, useState } from 'react';
import defaultSettings from "../../config/defaultSettings";
import Logo from "@/assets/logo.png";
import { Link, Outlet, useLocation, useNavigate, } from "@tanstack/react-router";
import { type IMenu, menus } from "../../config/menu";
import { useTranslation } from "react-i18next";
import KeyIcon from "@/components/Icon/KeyIcon.tsx";

// 递归函数，将路由配置转换为菜单配置
function convertMenusIcon(menus: IMenu[], t: (key: string, v?: string) => string, parentKey: string = ''): IMenu[] {
  return menus.map(item => {
    let translationKey = item.nameTranslationKey;
    if (!translationKey && item.name) {
      // 拼接翻译键
      translationKey = parentKey ? `${parentKey}.${item.name}` : `menu.${item.name}`;
    }

    const menuItem: IMenu = {
      ...item,
      icon: <KeyIcon icon={item.icon} />,
      // 使用翻译函数翻译键
      name: t(translationKey, item.name),
    };
    if (item.children) {
      menuItem.children = convertMenusIcon(item.children, t, translationKey);
    }
    return menuItem;
  });
}

export default function Layout(props: any) {
  const { t } = useTranslation();
  const menuItems = useMemo(() => {
    return {
      ...menus,
      // @ts-ignore
      children: convertMenusIcon(menus.children!, t),
    }
  }, [t]);
  const location = useLocation();
  const navigate = useNavigate();
  // console.debug('', menuItems)
  // console.debug('')
  // console.debug('')
  // console.debug('')
  // console.debug('')
  if (Object.keys(props).length !== 0) {
    console.log('Layout', { ...props });
  }
  // const routeApi = getRouteApi("/posts/$postId");
  // useBlocker({ shouldBlockFn: () => false });
  // console.debug('welcome routeApi', routeApi);
  // // const promise = async () => 'test';
  // // console.debug('welcome useAwaited', useAwaited<string>({ promise: promise() }));
  // console.debug('welcome useCanGoBack', useCanGoBack());
  // console.debug('welcome useLinkProps', useLinkProps({ to: '' }));
  // console.debug('welcome useLoaderData', useLoaderData({ from: '/_auth_pro_layout/system/group/' }));
  // console.debug('welcome useLoaderData', useLoaderData({ from: '/_auth_pro_layout/system/group/' }));
  // console.debug('welcome useLoaderDeps', useLoaderDeps({ from: '/_auth_pro_layout/system/group/' }));
  // console.debug('welcome useLocation', useLocation());
  // console.debug('welcome useMatch', useMatch({ from: rootRouteId }));
  // console.debug('welcome useMatch', useMatch({ from: '/_auth_pro_layout/system/group/' }));
  // console.debug('welcome useMatches', useMatches());
  // console.debug('welcome useMatchRoute', useMatchRoute());
  // console.debug('welcome useNavigate', useNavigate());
  // console.debug('welcome useParentMatches', useParentMatches());
  // console.debug('welcome useChildMatches', useChildMatches());
  // console.debug('welcome useParams', useParams({ from: '/_auth_pro_layout/system/group/' }));
  // console.debug('welcome useRouter', useRouter());
  // console.debug('welcome useRouterState', useRouterState());
  // console.debug('welcome useRouteContext', useRouteContext({ from: '/_auth_pro_layout/system/group/' }));
  // console.debug('welcome useSearch', useSearch({ from: '/_auth_pro_layout/system/group/' }));
  // console.debug('welcome useUrlState', useUrlState());
  const [settings, setSetting] = useState<Partial<ProSettings> | undefined>(defaultSettings);

  // @ts-ignore
  const [num, setNum] = useState(45);
  if (typeof document === 'undefined') {
    return <div />;
  }
  return (
    <div
      id="test-pro-layout"
      style={{
        height: '100vh',
        overflow: 'auto',
      }}
    >
      <ProLayout
        prefixCls="my-prefix"
        siderWidth={256}
        logo={Logo}
        menu={{
          locale: false,
          collapsedShowGroupTitle: true,
          type: 'sub',
        }}
        bgLayoutImgList={[
          {
            src: 'https://img.alicdn.com/imgextra/i2/O1CN01O4etvp1DvpFLKfuWq_!!6000000000279-2-tps-609-606.png',
            left: 85,
            bottom: 100,
            height: '303px',
          },
          {
            src: 'https://img.alicdn.com/imgextra/i2/O1CN01O4etvp1DvpFLKfuWq_!!6000000000279-2-tps-609-606.png',
            bottom: -68,
            right: -45,
            height: '303px',
          },
          {
            src: 'https://img.alicdn.com/imgextra/i3/O1CN018NxReL1shX85Yz6Cx_!!6000000005798-2-tps-884-496.png',
            bottom: 0,
            left: 0,
            width: '331px',
          },
        ]}
        appList={[
          {
            icon: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
            title: 'Ant Design',
            desc: '杭州市较知名的 UI 设计语言',
            url: 'https://ant.design',
          },
          {
            icon: 'https://gw.alipayobjects.com/zos/antfincdn/FLrTNDvlna/antv.png',
            title: 'AntV',
            desc: '蚂蚁集团全新一代数据可视化解决方案',
            url: 'https://antv.vision/',
            target: '_blank',
          },
          {
            icon: 'https://gw.alipayobjects.com/zos/antfincdn/upvrAjAPQX/Logo_Tech%252520UI.svg',
            title: 'Pro Components',
            desc: '专业级 UI 组件库',
            url: 'https://procomponents.ant.design/',
          },
          {
            icon: 'https://img.alicdn.com/tfs/TB1zomHwxv1gK0jSZFFXXb0sXXa-200-200.png',
            title: 'umi',
            desc: '插件化的企业级前端应用框架。',
            url: 'https://umijs.org/zh-CN/docs',
          },

          {
            icon: 'https://gw.alipayobjects.com/zos/bmw-prod/8a74c1d3-16f3-4719-be63-15e467a68a24/km0cv8vn_w500_h500.png',
            title: 'qiankun',
            desc: '可能是你见过最完善的微前端解决方案🧐',
            url: 'https://qiankun.umijs.org/',
          },
          {
            icon: 'https://gw.alipayobjects.com/zos/rmsportal/XuVpGqBFxXplzvLjJBZB.svg',
            title: '语雀',
            desc: '知识创作与分享工具',
            url: 'https://www.yuque.com/',
          },
          {
            icon: 'https://gw.alipayobjects.com/zos/rmsportal/LFooOLwmxGLsltmUjTAP.svg',
            title: 'Kitchen ',
            desc: 'Sketch 工具集',
            url: 'https://kitchen.alipay.com/',
          },
          {
            icon: 'https://gw.alipayobjects.com/zos/bmw-prod/d3e3eb39-1cd7-4aa5-827c-877deced6b7e/lalxt4g3_w256_h256.png',
            title: 'dumi',
            desc: '为组件开发场景而生的文档工具',
            url: 'https://d.umijs.org/zh-CN',
          },
        ]}
        route={menuItems}
        location={{
          pathname: location.pathname,
        }}
        token={{
          header: {
            colorBgMenuItemSelected: 'rgba(0,0,0,0.04)',
          },
        }}
        avatarProps={{
          src: 'https://gw.alipayobjects.com/zos/antfincdn/efFD%24IOql2/weixintupian_20170331104822.jpg',
          size: 'small',
          title: '七妮妮',
          render: (_props, dom) => {
            return (
              <Dropdown
                menu={{
                  items: [
                    {
                      key: 'logout',
                      icon: <LogoutOutlined />,
                      label: '退出登录',
                      onClick: () => {
                        navigate({ to: '/user/login' });
                      }
                    },
                  ],
                }}
              >
                {dom}
              </Dropdown>
            );
          },
        }}
        actionsRender={(props) => {
          if (props.isMobile) return [];
          if (typeof window === 'undefined') return [];
          return [
            <InfoCircleFilled key="InfoCircleFilled" />,
            <QuestionCircleFilled key="QuestionCircleFilled" />,
            <GithubFilled key="GithubFilled" />,
          ];
        }}
        headerTitleRender={(logo, title, _) => {
          const defaultDom = (
            <a>
              {logo}
              {title}
            </a>
          );
          if (typeof window === 'undefined') return defaultDom;
          if (document.body.clientWidth < 1400) {
            return defaultDom;
          }
          if (_.isMobile) return defaultDom;
          return (
            <>
              {defaultDom}
            </>
          );
        }}
        menuFooterRender={(props) => {
          if (props?.collapsed) return undefined;
          return (
            <div
              style={{
                textAlign: 'center',
                paddingBlockStart: 12,
              }}
            >
              <div>© {new Date().getFullYear()} XX 科技公司</div>
              <div>by Ant Design</div>
            </div>
          );
        }}
        // onMenuHeaderClick={(e) => console.log(e)}
        // menuItemRender={(item, dom) => {
        //   console.log('menuItemRender', item, dom);
        //   if (item.isUrl) {
        //
        //   }
        //   return (
        //     <div
        //       onClick={() => {
        //         setPathname(item.path || '/welcome');
        //       }}
        //     >
        //       {dom}
        //     </div>
        //   );
        // }}
        menuItemRender={(menuItemProps, defaultDom) => {
          // console.log('menuItemRender', menuItemProps, defaultDom);
          if (menuItemProps.isUrl) {
            return (
              // handle wildcard route path, for example /slave/* from qiankun
              <Link to={menuItemProps.path} target={menuItemProps.target || '_blank'}>
                {defaultDom}
              </Link>
            );
          }
          if (menuItemProps.isUrl || menuItemProps.children) {
            return defaultDom;
          }
          if (menuItemProps.path && location.pathname !== menuItemProps.path) {
            // return defaultDom;
            return (
              // handle wildcard route path, for example /slave/* from qiankun
              <Link to={menuItemProps.path.replace('/*', '')} target={menuItemProps.target}>
                {defaultDom}
              </Link>
            );
          }
          return defaultDom;
        }}
        itemRender={(route, _, routes) => {
          // console.log('itemRender', route, _, routes);
          const { title, path } = route;
          const label = title
          const last = routes[routes.length - 1]
          if (last) {
            // @ts-ignore
            if (last.path === path || last.linkPath === path) {
              return <span>{label}</span>;
            }
          }
          return <Link to={path}>{label}</Link>;
        }}
        {...settings}
      >
        <Outlet />
      </ProLayout>
      <SettingDrawer
        pathname={location.pathname}
        enableDarkTheme
        getContainer={(e: any) => {
          if (typeof window === 'undefined') return e;
          return document.getElementById('test-pro-layout');
        }}
        settings={settings}
        onSettingChange={(changeSetting) => {
          setSetting(changeSetting);
        }}
        disableUrlParams={true}
      />
    </div>
  );
};
