import React, { useState, useEffect } from 'react';
import { LoginForm } from './components/LoginForm';
import { Layers } from 'lucide-react';

function App() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-6 lg:px-8">
      
      {/* Background Dot Pattern */}
      <div className="absolute inset-0 bg-dot-pattern [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)] pointer-events-none" />

      <div className={`w-full max-w-[400px] transition-all duration-700 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center bg-white p-2 rounded-md justify-center mb-2">
            <Layers className="h-10 w-10 text-black" strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 mb-2">
            Log in to Evil Martins
          </h1>
          <p className="text-sm text-gray-500 text-center max-w-xs">
            Welcome back to the workspace. Enter your credentials to continue building.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

          {/* Top colored line border */}
          <div className="h-1 w-full bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-600 opacity-80" />
          
          {/* Main form */}
          <div className="p-8">
            <LoginForm />
          </div>
          
          {/* Register */}
          <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-500">
              Don't have an account?{' '}
              <a href="#" className="font-medium text-gray-900 hover:underline">
                Request access
              </a>
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}

export default App;