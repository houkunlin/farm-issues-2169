import { createFileRoute } from "@tanstack/react-router";
import Login from '@/pages/User/Login';

export const Route = createFileRoute('/user/login')({
  component: Login,
})
