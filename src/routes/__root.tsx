import { createRootRoute, Outlet } from '@tanstack/react-router'
import { ToastHost } from '@/components/ui/ToastHost'

export const Route = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <ToastHost />
    </>
  ),
})
