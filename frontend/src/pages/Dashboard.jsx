import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Store, Sparkles, TrendingUp, Package } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { businessService } from '../services/services'

export default function Dashboard() {
  const { user } = useAuthStore()
  const [businesses, setBusinesses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadBusinesses()
  }, [])

  const loadBusinesses = async () => {
    try {
      const data = await businessService.getAll()
      setBusinesses(data)
    } catch (error) {
      console.error('Error loading businesses:', error)
    } finally {
      setLoading(false)
    }
  }

  const stats = [
    {
      title: 'Mis Negocios',
      value: businesses.length,
      icon: Store,
      color: 'bg-blue-500',
      link: '/businesses'
    },
    {
      title: 'Posts Generados',
      value: '12',
      icon: Sparkles,
      color: 'bg-primary-500',
      link: '/posts'
    },
    {
      title: 'Productos',
      value: '24',
      icon: Package,
      color: 'bg-green-500',
      link: '/products'
    },
    {
      title: 'Plan Actual',
      value: user?.plan || 'Básico',
      icon: TrendingUp,
      color: 'bg-purple-500',
      link: '#'
    }
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          ¡Hola, {user?.full_name}! 👋
        </h1>
        <p className="text-gray-600 mt-2">
          Bienvenido a tu plataforma de IA para emprendimientos
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Link
            key={index}
            to={stat.link}
            className="card hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Acciones Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/businesses"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 transition-colors"
          >
            <Store className="w-8 h-8 text-primary-600 mb-2" />
            <h3 className="font-semibold text-gray-900">Crear Negocio</h3>
            <p className="text-sm text-gray-600 mt-1">
              Agrega un nuevo negocio a tu cuenta
            </p>
          </Link>
          
          <Link
            to="/posts"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 transition-colors"
          >
            <Sparkles className="w-8 h-8 text-primary-600 mb-2" />
            <h3 className="font-semibold text-gray-900">Generar Post IA</h3>
            <p className="text-sm text-gray-600 mt-1">
              Crea contenido con inteligencia artificial
            </p>
          </Link>
          
          <Link
            to="/products"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 transition-colors"
          >
            <Package className="w-8 h-8 text-primary-600 mb-2" />
            <h3 className="font-semibold text-gray-900">Gestionar Productos</h3>
            <p className="text-sm text-gray-600 mt-1">
              Administra tu catálogo de productos
            </p>
          </Link>
        </div>
      </div>

      {/* Recent Businesses */}
      {businesses.length > 0 && (
        <div className="card mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Tus Negocios</h2>
          <div className="space-y-3">
            {businesses.slice(0, 3).map((business) => (
              <div
                key={business.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <Store className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{business.name}</h3>
                    <p className="text-sm text-gray-600">{business.business_type}</p>
                  </div>
                </div>
                <Link
                  to={`/businesses`}
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  Ver detalles →
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
