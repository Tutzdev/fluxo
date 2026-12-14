import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { RequireSession } from '@/components/app-shell'
import { SessionProvider } from '@/features/auth/session'
import { WelcomePage } from '@/features/auth/welcome-page'
import { ApiError } from '@/lib/api'
import './index.css'

const queries = new QueryClient({
  defaultOptions: {
    queries: {
      // A 4xx will not get better by asking again; a dropped connection might.
      retry: (failures, error) => !(error instanceof ApiError && error.status < 500) && failures < 2,
    },
  },
})

const router = createBrowserRouter([
  { path: '/welcome', element: <WelcomePage /> },
  {
    element: <RequireSession />,
    HydrateFallback: () => null,
    children: [
      {
        path: '/',
        lazy: async () => ({ Component: (await import('@/features/overview/overview-page')).OverviewPage }),
      },
      {
        path: '/review',
        lazy: async () => ({ Component: (await import('@/features/review/review-page')).ReviewPage }),
      },
      {
        path: '/transactions',
        lazy: async () => ({ Component: (await import('@/features/transactions/transactions-page')).TransactionsPage }),
      },
      {
        path: '/import',
        lazy: async () => ({ Component: (await import('@/features/imports/import-page')).ImportPage }),
      },
      {
        path: '/budgets',
        lazy: async () => ({ Component: (await import('@/features/budgets/budgets-page')).BudgetsPage }),
      },
      {
        path: '/categories',
        lazy: async () => ({ Component: (await import('@/features/categories/categories-page')).CategoriesPage }),
      },
      {
        path: '/accounts',
        lazy: async () => ({ Component: (await import('@/features/accounts/accounts-page')).AccountsPage }),
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queries}>
      <SessionProvider>
        <RouterProvider router={router} />
      </SessionProvider>
    </QueryClientProvider>
  </StrictMode>,
)
