import { createFileRoute, Outlet } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import Sidebar from './layout/components/Sidebar';
import Navbar from './layout/components/Navbar';

// Create a single QueryClient instance
const queryClient = new QueryClient();

export const Route = createFileRoute('/admin')({
  component: AppLayout,
});

function AppLayout(){
   return (
      <QueryClientProvider client={queryClient}>
        <div className="flex min-h-screen bg-gray-50">
          <Sidebar />
    
          <div className="flex-1 flex flex-col">
            <Navbar />
            <main className="p-4 flex-1 overflow-auto">
              <Outlet /> {/* Render child route here */}
            </main>
          </div>
        </div>
      </QueryClientProvider>
    );
}
