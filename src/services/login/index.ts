import { ApiAuthLoginCaptcha, ApiAuthLoginPassword } from '@/api/ServerApi';
import { request } from '@/umijs/plugin-request';

/**
 * 验证码登录
 * @param data 参数
 * @param options 自定义参数
 */
export async function captchaLogin(
  data: any,
  options: Record<string, any> = {},
) {
  return request<any>(ApiAuthLoginCaptcha, {
    method: 'POST',
    data,
    ...options,
  });
}

/** 登录接口 */
export async function passwordLogin(
  body: any,
  options?: { [key: string]: any },
) {
  return request<any>(ApiAuthLoginPassword, {
    method: 'POST',
    data: body,
    ...(options || {}),
  });
}
