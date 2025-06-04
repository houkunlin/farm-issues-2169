import { encryptValues, getAccessToken, setAccessToken } from '@houkunlin/antd-utils';
import { useLoginSuccess } from './hooks';
import { captchaLogin, passwordLogin } from '@/services/login';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { LoginForm, ProFormCheckbox, ProFormText } from '@ant-design/pro-components';
import { Helmet } from 'react-helmet-async';
import { useRequest } from 'ahooks';
import { type FormInstance, message, Spin, Tabs } from 'antd';
import { isNil } from '@/services';
import { useMemo, useRef, useState } from 'react';
import Settings from '../../../../config/defaultSettings';
import { LoginMessage, useStyles } from './commons';
import { useTranslation } from 'react-i18next';

const Login = () => {
  const formRef = useRef<FormInstance>(null);
  const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined);
  const [type, setType] = useState<string>('password');
  const { styles } = useStyles();
  const { t } = useTranslation();
  const { doLoginSuccess } = useLoginSuccess({ checkLogin: true });

  const checkCaptchaError = (error: any) => {
    formRef.current?.setFieldsValue({ ...formRef.current?.getFieldsValue(), captcha: '' });
  };

  const { loading: loginLoading, runAsync: handleSubmit } = useRequest(
    async (values: any) => {
      try {
        setErrorMessage(undefined);
        // 登录之前检测 Token 并清理 Token
        if (!isNil(getAccessToken())) {
          setAccessToken(null);
        }
        let data;
        if (type === 'password') {
          const encodeValues = await encryptValues(values, ['password']);
          // 登录
          data = await passwordLogin(
            {
              ...encodeValues,
              captcha: { code: encodeValues.captcha, token: '' },
            },
            {
              ignoreErrorHandler: true,
            },
          );
        } else if (type === 'mobile') {
          data = await captchaLogin(
            { account: values.account, code: values.code, ...values },
            {
              ignoreErrorHandler: true,
            },
          );
        } else {
          throw new Error('不支持的登录类型');
        }

        await doLoginSuccess?.(data, values.autoLogin);
      } catch (error: any) {
        console.log('登录失败', error);
        message.error(`${error.response.data.code}: ${error.response.data.message}`);
        checkCaptchaError(error);
        if (type === 'mobile') {
          formRef.current?.setFieldsValue({ code: '' });
        }
        setErrorMessage(error.response.data.message);
      }
    },
    { manual: true },
  );

  const loginTypeItems = useMemo(() => {
    const items = [
      {
        key: 'password',
        label: '账号密码登录',
      },
    ];
    return items;
  }, []);

  return (
    <div className={styles.container}>
      <Helmet>
        <title>
          {t('menu.login')}
          {Settings.title && ` - ${Settings.title}`}
        </title>
      </Helmet>
      <div
        style={{
          flex: '1',
          padding: '32px 0',
        }}
      >
        <LoginForm
          formRef={formRef}
          contentStyle={{
            minWidth: 280,
            maxWidth: '75vw',
          }}
          // logo={<img alt="logo" src="/logo.svg" />}
          title="Ant Design"
          subTitle={<></>}
          initialValues={{
            autoLogin: true,
          }}
          actions={
            <>
            </>
          }
          onFinish={async (values) => {
            await handleSubmit(values);
          }}
        >
          <Tabs
            activeKey={type}
            onChange={(v) => {
              setType(v);
              setErrorMessage(undefined);
              formRef.current?.setFieldsValue({ captcha: '' });
            }}
            centered
            items={loginTypeItems}
          />
          <Spin spinning={loginLoading}>
            {!isNil(errorMessage) && <LoginMessage content={errorMessage} />}
            {type === 'password' && (
              <>
                <ProFormText
                  name="username"
                  fieldProps={{
                    size: 'large',
                    prefix: <UserOutlined />,
                    autoComplete: 'username',
                  }}
                  placeholder={'用户名/手机号/电子邮箱'}
                  rules={[
                    {
                      required: true,
                      message: '请输入用户名/手机号/电子邮箱',
                    },
                  ]}
                />
                <ProFormText.Password
                  name="password"
                  fieldProps={{
                    size: 'large',
                    prefix: <LockOutlined />,
                    allowClear: true,
                    autoComplete: 'password',
                  }}
                  placeholder={'登录密码'}
                  rules={[
                    {
                      required: true,
                      message: '请输入登录密码',
                    },
                  ]}
                />
              </>
            )}

            {type === 'captcha' && (
              <>
                captcha
              </>
            )}
            <div
              style={{
                marginBottom: 24,
              }}
            >
              <ProFormCheckbox noStyle name="autoLogin">自动登录</ProFormCheckbox>
            </div>
          </Spin>
        </LoginForm>
      </div>
    </div>
  );
};

export default Login;
