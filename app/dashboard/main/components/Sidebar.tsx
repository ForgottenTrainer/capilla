'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  BookOpen,
  Users,
  Calendar,
  Settings,
  BookOpenText,
  Globe,
  Bell,
} from 'lucide-react';

const menu = [
  { name: 'Inicio', href: 'main', icon: Home },
  { name: 'Catequesis', href: 'catequesis', icon: BookOpen },
  { name: 'Crear Alerta', href: 'alerts', icon: Bell },
  { name: 'Crear Usuario', href: 'Registrarse', icon: Users },
  { name: 'Posts', href: '/Blog/create', icon: BookOpenText },
  { name: 'Eventos', href: '/eventos', icon: Calendar },
  { name: 'Configuración', href: '/configuracion', icon: Settings },
  { name: 'Sitio Web', href: '/', icon: Globe},
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="h-screen w-64 bg-white border-r border-neutral-200 flex flex-col">
      
      {/* Encabezado */}
      <div className="px-6 py-5 text-lg font-semibold text-neutral-800">
        Capilla Sagrado Corazon
      </div>

      {/* Navegación */}
      <nav className="flex-1 px-4 space-y-1">
        {menu.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition
                ${
                  active
                    ? 'bg-neutral-100 text-neutral-900 font-medium'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                }
              `}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Pie */}
      <div className="p-4 border-t border-neutral-200 text-xs text-neutral-500 text-center">
        <button className='bg-red-100 text-red-500 p-3 border-red-100 rounded-lg w-full'>Salir</button>
      </div>
    </aside>
  );
}
