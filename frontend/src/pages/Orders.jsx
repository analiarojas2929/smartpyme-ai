import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import {
  ShoppingBag, Plus, Phone, MapPin, Clock,
  CheckCircle, XCircle, Truck, ChefHat,
  MessageCircle, RefreshCw, Trash2
} from 'lucide-react'
import { businessService, orderService } from '../services/services'

const STATUS_CONFIG = {
  pendiente:       { label: 'Pendiente',       color: 'bg-yellow-100 text-yellow-800', icon: Clock },
  confirmado:      { label: 'Confirmado',      color: 'bg-blue-100 text-blue-800',     icon: CheckCircle },
  en_preparacion:  { label: 'En preparación',  color: 'bg-orange-100 text-orange-800', icon: ChefHat },
  en_camino:       { label: 'En camino',        color: 'bg-purple-100 text-purple-800', icon: Truck },
  entregado:       { label: 'Entregado',        color: 'bg-green-100 text-green-800',   icon: CheckCircle },
  cancelado:       { label: 'Cancelado',        color: 'bg-red-100 text-red-800',       icon: XCircle },
}

const NEXT_STATUS = {
  pendiente: 'confirmado',
  confirmado: 'en_preparacion',
  en_preparacion: 'en_camino',
  en_camino: 'entregado',
}

export default function Orders() {
  const [businesses, setBusinesses] = useState([])
  const [selectedBusiness, setSelectedBusiness] = useState(null)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [showNewOrder, setShowNewOrder] = useState(false)
  const [statusFilter, setStatusFilter] = useState('')
  const [webhookUrl, setWebhookUrl] = useState('')

  const [newOrder, setNewOrder] = useState({
    customer_name: '',
    customer_phone: '',
    customer_address: '',
    notes: '',
    itemsText: ''
  })

  useEffect(() => {
    loadBusinesses()
  }, [])

  useEffect(() => {
    if (selectedBusiness) {
      loadOrders()
      setWebhookUrl(`${window.location.origin}/api/orders/whatsapp/webhook?business_id=${selectedBusiness.id}`)
    }
  }, [selectedBusiness, statusFilter])

  const loadBusinesses = async () => {
    try {
      const data = await businessService.getAll()
      setBusinesses(data)
      if (data.length > 0) setSelectedBusiness(data[0])
    } catch {
      toast.error('Error al cargar negocios')
    }
  }

  const loadOrders = async () => {
    setLoading(true)
    try {
      const data = await orderService.getByBusiness(selectedBusiness.id, statusFilter)
      setOrders(data)
    } catch {
      toast.error('Error al cargar pedidos')
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (orderId, newStatus) => {
    try {
      await orderService.updateStatus(orderId, newStatus)
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
      toast.success('Estado actualizado')
    } catch {
      toast.error('Error al actualizar')
    }
  }

  const deleteOrder = async (orderId) => {
    if (!confirm('¿Eliminar este pedido?')) return
    try {
      await orderService.delete(orderId)
      setOrders(prev => prev.filter(o => o.id !== orderId))
      toast.success('Pedido eliminado')
    } catch {
      toast.error('Error al eliminar')
    }
  }

  const parseItemsText = (text) => {
    return text.split('\n')
      .map(l => l.trim())
      .filter(Boolean)
      .map(line => {
        const match = line.match(/^(\d+)\s+(.+?)\s*[\-–]\s*\$?([\d.]+)$/) ||
                      line.match(/^(\d+)\s+(.+)$/)
        if (match) {
          return {
            product: match[2].trim(),
            qty: parseInt(match[1]),
            price: match[3] ? parseFloat(match[3]) : 0
          }
        }
        return { product: line, qty: 1, price: 0 }
      })
  }

  const handleCreateOrder = async (e) => {
    e.preventDefault()
    if (!selectedBusiness) return
    try {
      const items = parseItemsText(newOrder.itemsText)
      await orderService.create({
        business_id: selectedBusiness.id,
        customer_name: newOrder.customer_name,
        customer_phone: newOrder.customer_phone,
        customer_address: newOrder.customer_address,
        notes: newOrder.notes,
        items,
        source: 'manual'
      })
      toast.success('Pedido creado')
      setShowNewOrder(false)
      setNewOrder({ customer_name: '', customer_phone: '', customer_address: '', notes: '', itemsText: '' })
      loadOrders()
    } catch {
      toast.error('Error al crear pedido')
    }
  }

  const parseItems = (itemsJson) => {
    try { return JSON.parse(itemsJson) } catch { return [] }
  }

  const pendingCount = orders.filter(o => o.status === 'pendiente').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <ShoppingBag className="w-8 h-8 text-primary-500" />
            Pedidos
          </h1>
          <p className="text-gray-500 mt-1">Gestiona los pedidos de tu negocio</p>
        </div>
        <div className="flex gap-3">
          <button onClick={loadOrders} className="btn-secondary flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Actualizar
          </button>
          <button onClick={() => setShowNewOrder(true)} className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nuevo Pedido
          </button>
        </div>
      </div>

      {/* Selector de negocio */}
      {businesses.length > 1 && (
        <div className="flex gap-2 flex-wrap">
          {businesses.map(b => (
            <button
              key={b.id}
              onClick={() => setSelectedBusiness(b)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                selectedBusiness?.id === b.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-primary-300'
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      )}

      {/* Webhook Info */}
      {selectedBusiness && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <MessageCircle className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-green-800">Integración WhatsApp (Twilio)</p>
              <p className="text-sm text-green-700 mt-1">
                Configura este URL en tu Twilio Sandbox → "A message comes in":
              </p>
              <div className="flex items-center gap-2 mt-2">
                <code className="flex-1 text-xs bg-white border border-green-200 rounded px-3 py-2 text-gray-700 break-all">
                  {webhookUrl}
                </code>
                <button
                  onClick={() => { navigator.clipboard.writeText(webhookUrl); toast.success('URL copiada') }}
                  className="shrink-0 px-3 py-2 bg-green-600 text-white rounded-lg text-xs hover:bg-green-700"
                >
                  Copiar
                </button>
              </div>
              <p className="text-xs text-green-600 mt-2">
                Los clientes escriben su pedido por WhatsApp y se guarda aquí automáticamente.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Filtros */}
      <div className="flex gap-2 flex-wrap">
        {[['', 'Todos'], ...Object.entries(STATUS_CONFIG).map(([k, v]) => [k, v.label])].map(([val, label]) => (
          <button
            key={val}
            onClick={() => setStatusFilter(val)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              statusFilter === val
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {label}
            {val === '' && pendingCount > 0 && (
              <span className="ml-1.5 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">
                {pendingCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Lista de pedidos */}
      {loading ? (
        <div className="text-center py-12 text-gray-400">Cargando pedidos...</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
          <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No hay pedidos {statusFilter ? `con estado "${STATUS_CONFIG[statusFilter]?.label}"` : 'aún'}</p>
          <button onClick={() => setShowNewOrder(true)} className="mt-4 btn-primary">
            Crear primer pedido
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map(order => {
            const items = parseItems(order.items)
            const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.pendiente
            const StatusIcon = cfg.icon
            const nextStatus = NEXT_STATUS[order.status]

            return (
              <div key={order.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="font-bold text-gray-900">#{order.id} — {order.customer_name}</span>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${cfg.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {cfg.label}
                      </span>
                      {order.source === 'whatsapp' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          <MessageCircle className="w-3 h-3" />
                          WhatsApp
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                      {order.customer_phone && (
                        <span className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5" /> {order.customer_phone}
                        </span>
                      )}
                      {order.customer_address && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {order.customer_address}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(order.created_at).toLocaleString('es-CL')}
                      </span>
                    </div>

                    {/* Detalle items */}
                    <div className="mt-3 space-y-1">
                      {items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-gray-700">{item.qty}x {item.product}</span>
                          {item.price > 0 && (
                            <span className="text-gray-500">${(item.qty * item.price).toLocaleString('es-CL')}</span>
                          )}
                        </div>
                      ))}
                      {order.total > 0 && (
                        <div className="flex justify-between font-bold text-gray-900 pt-1 border-t border-gray-100">
                          <span>Total</span>
                          <span>${order.total.toLocaleString('es-CL')}</span>
                        </div>
                      )}
                    </div>

                    {order.whatsapp_message && (
                      <div className="mt-3 bg-gray-50 rounded-lg p-3 text-sm text-gray-600 italic">
                        "{order.whatsapp_message}"
                      </div>
                    )}
                    {order.notes && (
                      <p className="mt-2 text-sm text-gray-500">📝 {order.notes}</p>
                    )}
                  </div>

                  {/* Acciones */}
                  <div className="flex flex-col gap-2 shrink-0">
                    {nextStatus && (
                      <button
                        onClick={() => updateStatus(order.id, nextStatus)}
                        className="btn-primary text-xs px-3 py-1.5"
                      >
                        → {STATUS_CONFIG[nextStatus].label}
                      </button>
                    )}
                    {order.status !== 'cancelado' && order.status !== 'entregado' && (
                      <button
                        onClick={() => updateStatus(order.id, 'cancelado')}
                        className="text-xs px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                      >
                        Cancelar
                      </button>
                    )}
                    <button
                      onClick={() => deleteOrder(order.id)}
                      className="text-xs px-3 py-1.5 bg-gray-50 text-gray-500 rounded-lg hover:bg-gray-100 flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Modal nuevo pedido */}
      {showNewOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Nuevo Pedido Manual</h2>
              <p className="text-sm text-gray-500">Ingresa el pedido del cliente</p>
            </div>
            <form onSubmit={handleCreateOrder} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre cliente *</label>
                  <input
                    required
                    className="input-field"
                    placeholder="Juan Pérez"
                    value={newOrder.customer_name}
                    onChange={e => setNewOrder({...newOrder, customer_name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                  <input
                    className="input-field"
                    placeholder="+56 9 1234 5678"
                    value={newOrder.customer_phone}
                    onChange={e => setNewOrder({...newOrder, customer_phone: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dirección entrega</label>
                <input
                  className="input-field"
                  placeholder="Av. Principal 123"
                  value={newOrder.customer_address}
                  onChange={e => setNewOrder({...newOrder, customer_address: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Productos <span className="text-gray-400 font-normal">(una línea por ítem: "2 Hamburguesas - $5000")</span>
                </label>
                <textarea
                  required
                  rows={4}
                  className="input-field resize-none"
                  placeholder="2 Hamburguesas - $5000&#10;1 Bebida - $1500&#10;Papas Fritas"
                  value={newOrder.itemsText}
                  onChange={e => setNewOrder({...newOrder, itemsText: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notas</label>
                <input
                  className="input-field"
                  placeholder="Sin cebolla, extra salsa..."
                  value={newOrder.notes}
                  onChange={e => setNewOrder({...newOrder, notes: e.target.value})}
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowNewOrder(false)} className="btn-secondary flex-1">
                  Cancelar
                </button>
                <button type="submit" className="btn-primary flex-1">
                  Guardar Pedido
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
