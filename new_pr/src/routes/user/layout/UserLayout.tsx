import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/user/layout/UserLayout')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/app/layout/"!</div>
}
