"use client";

import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900 dark:bg-slate-800 border-r border-slate-700 dark:border-slate-600 p-6 overflow-y-auto">

      <h1 className="text-xl font-bold text-green-400 mb-8">
        QuickFitAI
      </h1>

      <nav className="flex flex-col space-y-4">

        <a
          href="/"
          className={`transition-colors ${isActive('/') ? 'text-green-400 bg-slate-800 px-3 py-2 rounded' : 'text-white hover:text-green-400'}`}
        >
          Overview
        </a>

        <a
          href="/features-page"
          className={`transition-colors ${isActive('/features') ? 'text-green-400 bg-slate-800 px-3 py-2 rounded' : 'text-white hover:text-green-400'}`}
        >
          Features
        </a>
        <div className="ml-4 flex flex-wrap gap-1">
          <a href="/features/secure-auth" className={`text-sm transition-colors ${isActive('/features/secure-auth') ? 'text-green-400' : 'text-gray-300 hover:text-green-400'}`}>🔐 Secure Authentication</a>
          <a href="/features/user-management" className={`text-sm transition-colors ${isActive('/features/user-management') ? 'text-green-400' : 'text-gray-300 hover:text-green-400'}`}>👤 User Management</a>
          <a href="/features/activity-tracking" className={`text-sm transition-colors ${isActive('/features/activity-tracking') ? 'text-green-400' : 'text-gray-300 hover:text-green-400'}`}>🏃 Activity Tracking</a>
          <a href="/features/ai-recommendations" className={`text-sm transition-colors ${isActive('/features/ai-recommendations') ? 'text-green-400' : 'text-gray-300 hover:text-green-400'}`}>🤖 AI Recommendations</a>
          <a href="/features/event-driven-architecture" className={`text-sm transition-colors ${isActive('/features/event-driven-architecture') ? 'text-green-400' : 'text-gray-300 hover:text-green-400'}`}>⚡ Event-Driven Architecture</a>
          <a href="/features/service-discovery" className={`text-sm transition-colors ${isActive('/features/service-discovery') ? 'text-green-400' : 'text-gray-300 hover:text-green-400'}`}>🔍 Service Discovery</a>
          <a href="/features/centralized-configuration" className={`text-sm transition-colors ${isActive('/features/centralized-configuration') ? 'text-green-400' : 'text-gray-300 hover:text-green-400'}`}>⚙️ Centralized Configuration</a>
        </div>

        <a
          href="/architecture"
          className={`transition-colors ${isActive('/architecture') ? 'text-green-400 bg-slate-800 px-3 py-2 rounded' : 'text-white hover:text-green-400'}`}
        >
          Architecture
        </a>

        <a
          href="/tech-stack"
          className={`transition-colors ${isActive('/tech-stack') ? 'text-green-400 bg-slate-800 px-3 py-2 rounded' : 'text-white hover:text-green-400'}`}
        >
          Tech Stack
        </a>

        <a
          href="/install"
          className={`transition-colors ${isActive('/install') ? 'text-green-400 bg-slate-800 px-3 py-2 rounded' : 'text-white hover:text-green-400'}`}
        >
          Installation
        </a>
        <div className="ml-4 space-y-2">
          <a
            href="/install/spring-boot"
            className={`block transition-colors text-sm ${isActive('/install/spring-boot') ? 'text-green-400 bg-slate-700 px-2 py-1 rounded' : 'text-gray-300 hover:text-green-400'}`}
          >
            🚀 Spring Boot
          </a>
          <a
            href="/install/rabbitmq"
            className={`block transition-colors text-sm ${isActive('/install/rabbitmq') ? 'text-green-400 bg-slate-700 px-2 py-1 rounded' : 'text-gray-300 hover:text-green-400'}`}
          >
            🐰 RabbitMQ
          </a>
          <a
            href="/install/eureka"
            className={`block transition-colors text-sm ${isActive('/install/eureka') ? 'text-green-400 bg-slate-700 px-2 py-1 rounded' : 'text-gray-300 hover:text-green-400'}`}
          >
            🔍 Eureka
          </a>
          <a
            href="/install/keycloak"
            className={`block transition-colors text-sm ${pathname.includes('keycloak') ? 'text-green-400 bg-slate-700 px-2 py-1 rounded' : 'text-gray-300 hover:text-green-400'}`}
          >
            🗝️ Keycloak
          </a>
          <a
            href="/install/mongodb"
            className={`block transition-colors text-sm ${pathname.includes('mongodb') ? 'text-green-400 bg-slate-700 px-2 py-1 rounded' : 'text-gray-300 hover:text-green-400'}`}
          >
            🍃 MongoDB
          </a>
          <a
            href="/install/gemini-ai"
            className={`block transition-colors text-sm ${pathname.includes('gemini') ? 'text-green-400 bg-slate-700 px-2 py-1 rounded' : 'text-gray-300 hover:text-green-400'}`}
          >
            🤖 Gemini AI
          </a>
          <a
            href="/install/docker"
            className={`block transition-colors text-sm ${pathname.includes('docker') ? 'text-green-400 bg-slate-700 px-2 py-1 rounded' : 'text-gray-300 hover:text-green-400'}`}
          >
            🐳 Docker
          </a>
          <a
            href="/install/kubernetes"
            className={`block transition-colors text-sm ${pathname.includes('kubernetes') ? 'text-green-400 bg-slate-700 px-2 py-1 rounded' : 'text-gray-300 hover:text-green-400'}`}
          >
            ☸️ Kubernetes
          </a>
        </div>

        <a
          href="#help"
          className={`transition-colors ${pathname.includes('help') ? 'text-green-400 bg-slate-800 px-3 py-2 rounded' : 'text-white hover:text-green-400'}`}
        >
          Help
        </a>

      </nav>

    </aside>
  )
}
