import { createFileRoute } from "@tanstack/react-router";
import { Button } from 'antd';
import { Link } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth_pro_layout/')({
  component: Index,
});

function Index() {
  return <><Link to={'/user/login'}><Button type={'primary'}>登录页</Button></Link></>
}
