import { createFileRoute } from '@tanstack/react-router'
import LoginForm from './auth/login/-components/LoginForm';

export const Route = createFileRoute('/')({
  component: LoginPage,
})

function LoginPage() {
  return (
    <div className="w-screen flex justify-center items-center m-auto h-screen bg-gray-100 p-6 shadow-xl">
      <LoginForm />
    </div>
  );
}
