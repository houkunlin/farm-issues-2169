import { getSettings } from '@/services/ant-design-pro/api';
import { useUrlHashState } from '@houkunlin/use-url-state';
import { getAccessToken, setAccessToken } from '@houkunlin/antd-utils';
import { useModel } from '@/umijs';
import { message, Modal } from 'antd';
import JSEncrypt from 'jsencrypt';
import { isNil } from '@/services';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { useBroadcastChannel } from 'use-broadcast-channel';
import { useLocation, useNavigate } from "@tanstack/react-router";

/**
 * 登录成功处理返回对象类型
 */
export type UseLoginSuccessResult = {
  /**
   * 登录成功处理
   * @param data 登录成功数据
   * @param useLocalStorage 使用 localStorage 存储Token，是否自动登录
   */
  doLoginSuccess: (data: any, useLocalStorage?: boolean) => Promise<void>;
  /**
   * 获取当前登录用户信息
   */
  fetchUserInfo: () => Promise<any | undefined>;
  /**
   * 登录成功跳转页面
   */
  jumpPage: () => void;
  /**
   * 登录成功处理进行中状态
   */
  loading: boolean;
};

function setRedirectUrlToken(redirectUrl: URL, publicKey: string) {
  const accessToken = getAccessToken();
  let accessTokenEncrypt;
  if (!isNil(accessToken) && accessToken.trim().length > 0 && publicKey.trim().length > 0) {
    const encrypt = new JSEncrypt();
    encrypt.setPublicKey(publicKey);
    accessTokenEncrypt = encrypt.encrypt(accessToken) as string;
  } else {
    accessTokenEncrypt = accessToken;
  }
  if (redirectUrl.hash.length > 0) {
    if (redirectUrl.hash.includes('?')) {
      // 场景： /#?xx=xxx
      const startIndex = redirectUrl.hash.indexOf('access_token');
      let hash = redirectUrl.hash;
      if (startIndex > 0) {
        // 场景： /#?access_token=xxx
        const lastOf = redirectUrl.hash.indexOf('&', startIndex);
        if (lastOf > 0) {
          // 场景： /#?access_token=xxx&xx=xxx
          hash =
            redirectUrl.hash.substring(0, startIndex) +
            redirectUrl.hash.substring(startIndex, lastOf);
        } else {
          // 场景： /#?access_token=xxx
          hash = redirectUrl.hash.substring(0, startIndex);
        }
      }
      if (hash === '#/?') {
        redirectUrl.hash = hash + `access_token=${accessTokenEncrypt ?? ''}`;
      } else {
        redirectUrl.hash = hash + `&access_token=${accessTokenEncrypt ?? ''}`;
      }
    } else {
      redirectUrl.hash = redirectUrl.hash + `?access_token=${accessTokenEncrypt ?? ''}`;
    }
  } else {
    if (redirectUrl.searchParams.has('access_token')) {
      redirectUrl.searchParams.set('access_token', accessTokenEncrypt ?? '');
    } else {
      redirectUrl.searchParams.append('access_token', accessTokenEncrypt ?? '');
    }
  }
}

/**
 * 登录成功处理
 */
export function useLoginSuccess(props?: {
  // 检查登录状态，如果已登录则跳转到首页
  checkLogin: boolean;
}): UseLoginSuccessResult {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const { initialState, setInitialState } = useModel('@@initialState');
  const [hashQuery] = useUrlHashState();
  const noticeLoginSuccess = useBroadcastChannel<string | undefined>(
    'LoginAccessToken',
    (event) => {
      if (event.data) {
        window.location.reload();
      }
    },
  );

  // 获取用户信息，并设置用户信息
  const fetchUserInfo = async () => {
    const userInfo = await initialState?.fetchUserInfo?.();
    if (userInfo) {
      flushSync(() => {
        setInitialState((s) => ({
          ...s,
          currentUser: userInfo,
        }));
      });
    }
    return userInfo;
  };

  // 登录成功跳转页面
  const jumpPage = () => {
    // if (!history) {
    //   if (window.location.hash.length === 0) {
    //     window.location.reload();
    //   } else {
    //     window.location.href = window.location.href.replace(window.location.hash, '');
    //   }
    //   return;
    // }
    const urlParams = new URL(window.location.href).searchParams;
    const redirect = (urlParams?.get?.('redirect') ?? hashQuery.redirect) || '/';
    // RSA 公钥，用来加密 AccessToken 并跳转到指定网址
    const publicKey = (urlParams?.get?.('rsaPublicKey') ?? hashQuery.publicKey) || '';
    if (
      redirect.toLowerCase().startsWith('http://') ||
      redirect.toLowerCase().startsWith('https://')
    ) {
      const redirectUrl = new URL(redirect);
      if (location.host === redirectUrl.host) {
        setRedirectUrlToken(redirectUrl, publicKey);
        window.location.href = redirectUrl.toString();
      } else {
        getSettings<string>('login.redirect.hosts.whitelist').then((hosts) => {
          if (hosts.includes(redirectUrl.host)) {
            setRedirectUrlToken(redirectUrl, publicKey);
            window.location.href = redirectUrl.toString();
          } else {
            Modal.error({
              title: '非法跳转',
              content: '跳转地址不在白名单内，如果您是合作方，请联系管理员把您的网站添加到白名单',
              centered: true,
            });
          }
        });
      }
    } else {
      navigate({ to: redirect });
    }
  };

  // 登录成功处理，设置 Token，获取用户信息，跳转页面
  const doLoginSuccess = async (data: any, useLocalStorage: boolean = true) => {
    try {
      setLoading(true);
      setAccessToken(data.accessToken, useLocalStorage);
      const userInfo = await fetchUserInfo();
      console.log('Login history', location, userInfo);
      message.success('登录成功！');
      noticeLoginSuccess(data.accessToken);
    } catch (e) {
      setLoading(false);
    }
    jumpPage();
  };

  useEffect(() => {
    if (props?.checkLogin) {
      fetchUserInfo().then((userInfo) => {
        if (userInfo) {
          jumpPage();
        }
      });
    }
  }, []);

  return {
    doLoginSuccess,
    fetchUserInfo,
    jumpPage,
    loading,
  };
}

export const EMAIL_REGEX =
  '[\\w!#$%&\'*+/=?^_`{|}~-]+(?:\\.[\\w!#$%&\'*+/=?^_`{|}~-]+)*@(?:[\\w](?:[\\w-]*[\\w])?\\.)+[\\w](?:[\\w-]*[\\w])?';
export const PHONE_REGEX = '^(?:(?:\\+|00)86)?1\\d{10}$';

/**
 * 发送手机号、电子邮箱验证码，并维护相关加载状态
 * @param checkCaptchaError 验证码错误处理
 * @param useTiming 是否使用 60s 倒计时
 */
