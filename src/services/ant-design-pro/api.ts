// @ts-ignore
/* eslint-disable */
import { ApiBaseCommonSettings, } from '@/api/ServerApi';
import { request } from '@/umijs/plugin-request';

export async function getSettings<T = any>(
  key: string,
  prefix: boolean = false,
  options?: { [key: string]: any },
) {
  return request<T>(ApiBaseCommonSettings + key, {
    method: 'GET',
    params: { prefix },
    ...(options || {}),
  });
}
