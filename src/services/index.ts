import { isAlipay, isDingTalk, isWeChat, isWeCom } from 'check-platform';
import { isAndroid, isIOS, isMobileOnly } from 'react-device-detect';

export * as ENUM from './server-enum';

export type IsOptional<K extends keyof T, T> = NonNullable<unknown> extends Pick<T, K> ? K : never;

export type DeepRequired<T> = T extends any
  ? {
    [K in keyof T]-?: IsOptional<K, T> extends never ? T[K] : DeepRequired<T[K]>;
  }
  : never;

export const isDev = process.env.NODE_ENV === 'development';

export default {
  isMobileAndroid: isMobileOnly && isAndroid,
  isMobileIOS: isMobileOnly && isIOS,
  isMobileWeChat: isMobileOnly && isWeChat,
  isMobileWeCom: isMobileOnly && isWeCom,
  isMobileAlipay: isMobileOnly && isAlipay,
  isMobileDingTalk: isMobileOnly && isDingTalk,
  isDev: isDev
};
export { isNil } from '@houkunlin/antd-utils';
