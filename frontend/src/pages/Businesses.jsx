import { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import { Plus, Store, Edit, Trash2 } from 'lucide-react'
import { businessService } from '../services/services'

export default function Businesses() {
  const [businesses, setBusinesses] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    business_type: 'comida_rapida',
    phone: '',
    address: '',
    instagram: '',
    facebook: '',
    whatsapp: '',
    has_delivery: 0
  })

  useEffect(() => {
    loadBusinesses()
  }, [])

  const loadBusinesses = async () => {
    try {
      const data = await businessService.getAll()
      setBusinesses(data)
    } catch (error) {
      toast.error('Error al cargar negocios')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await businessService.create(formData)
      toast.success('Negocio creado exitosamente')
      setShowModal(false)
      loadBusinesses()
      resetForm()
    } catch (error) {
      toast.error('Error al crear negocio')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este negocio?')) return
    
    try {
      await businessService.delete(id)
      toast.success('Negocio eliminado')
      loadBusinesses()
    } catch (error) {
      toast.error('Error al eliminar negocio')
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      business_type: 'comida_rapida',
      phone: '',
      address: '',
      instagram: '',
      facebook: '',
      whatsapp: '',
      has_delivery: 0
    })
  }

  const businessTypes = [
    { value: 'comida_rapida', label: 'Comida Rápida' },
    { value: 'restaurante', label: 'Restaurante' },
    { value: 'peluqueria', label: 'Peluquería' },
    { value: 'tienda', label: 'Tienda' },
    { value: 'feria', label: 'Feria' },
    { value: 'servicio', label: 'Servicio' },
    { value: 'otro', label: 'Otro' }
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mis Negocios</h1>
          <p className="text-gray-600 mt-2">Administra tus emprendimientos</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Nuevo Negocio
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      ) : businesses.length === 0 ? (
        <div className="card text-center py-12">
          <Store className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No tienes negocios registrados
          </h3>
          <p className="text-gray-600 mb-4">
            Crea tu primer negocio para comenzar
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary inline-flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Crear Primer Negocio
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businesses.map((business) => (
            <div key={business.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-primary-100 p-3 rounded-lg">
                  <Store className="w-6 h-6 text-primary-600" />
                </div>
                <div className="flex gap-2">
                  <button className="text-gray-600 hover:text-primary-600">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(business.id)}
                    className="text-gray-600 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {business.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {business.description || 'Sin descripción'}
              </p>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-gray-600">
                  <span className="font-medium">Tipo:</span>
                  <span className="ml-2 capitalize">{business.business_type.replace('_', ' ')}</span>
                </div>
                {business.phone && (
                  <div className="flex items-center text-gray-600">
                    <span className="font-medium">Tel:</span>
                    <span className="ml-2">{business.phone}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Nuevo Negocio</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del Negocio *
                </label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo de Negocio *
                </label>
                <select
                  required
                  className="input-field"
                  value={formData.business_type}
                  onChange={(e) => setFormData({ ...formData, business_type: e.target.value })}
                >
                  {businessTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción
                </label>
                <textarea
                  rows={3}
                  className="input-field"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    className="input-field"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    WhatsApp
                  </label>
                  <input
                    type="tel"
                    className="input-field"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dirección
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>

              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  id="delivery"
                  checked={formData.has_delivery === 1}
                  onChange={(e) => setFormData({ ...formData, has_delivery: e.target.checked ? 1 : 0 })}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <label htmlFor="delivery" className="text-sm font-medium text-gray-700">
                  Tiene delivery
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    resetForm()
                  }}
                  className="flex-1 btn-secondary"
                >
                  Cancelar
                </button>
                <button type="submit" className="flex-1 btn-primary">
                  Crear Negocio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
