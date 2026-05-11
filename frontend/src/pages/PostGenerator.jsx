import { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import { Sparkles, Copy, Save, Instagram, Facebook } from 'lucide-react'
import { businessService, postService } from '../services/services'

export default function PostGenerator() {
  const [businesses, setBusinesses] = useState([])
  const [selectedBusiness, setSelectedBusiness] = useState('')
  const [prompt, setPrompt] = useState('')
  const [tone, setTone] = useState('amigable')
  const [platform, setPlatform] = useState('ambos')
  const [generatedPost, setGeneratedPost] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadBusinesses()
  }, [])

  const loadBusinesses = async () => {
    try {
      const data = await businessService.getAll()
      setBusinesses(data)
      if (data.length > 0) {
        setSelectedBusiness(data[0].id.toString())
      }
    } catch (error) {
      toast.error('Error al cargar negocios')
    }
  }

  const handleGenerate = async (e) => {
    e.preventDefault()
    
    if (!selectedBusiness) {
      toast.error('Selecciona un negocio primero')
      return
    }

    setLoading(true)

    try {
      const data = await postService.generatePost({
        prompt,
        business_id: parseInt(selectedBusiness),
        platform,
        tone,
        include_hashtags: true
      })
      
      setGeneratedPost(data)
      toast.success('¡Post generado con IA!')
    } catch (error) {
      toast.error('Error al generar post')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    const fullText = `${generatedPost.content}\n\n${generatedPost.hashtags || ''}`
    navigator.clipboard.writeText(fullText)
    toast.success('¡Copiado al portapapeles!')
  }

  const handleSave = async () => {
    if (!generatedPost) return

    try {
      await postService.savePost({
        user_prompt: prompt,
        content: generatedPost.content,
        hashtags: generatedPost.hashtags,
        platform,
        business_id: parseInt(selectedBusiness)
      })
      toast.success('Post guardado')
    } catch (error) {
      toast.error('Error al guardar post')
    }
  }

  const toneOptions = [
    { value: 'amigable', label: 'Amigable 😊' },
    { value: 'profesional', label: 'Profesional 💼' },
    { value: 'juvenil', label: 'Juvenil 🔥' },
    { value: 'elegante', label: 'Elegante ✨' }
  ]

  const platformOptions = [
    { value: 'ambos', label: 'Instagram y Facebook', icon: Sparkles },
    { value: 'instagram', label: 'Instagram', icon: Instagram },
    { value: 'facebook', label: 'Facebook', icon: Facebook }
  ]

  if (businesses.length === 0) {
    return (
      <div className="card text-center py-12">
        <Sparkles className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Necesitas crear un negocio primero
        </h3>
        <p className="text-gray-600 mb-4">
          Ve a "Mis Negocios" para crear tu primer emprendimiento
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-primary-600" />
          Generador de Posts IA
        </h1>
        <p className="text-gray-600 mt-2">
          Crea contenido atractivo para tus redes sociales en segundos
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Crea tu publicación
          </h2>

          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Negocio
              </label>
              <select
                className="input-field"
                value={selectedBusiness}
                onChange={(e) => setSelectedBusiness(e.target.value)}
              >
                {businesses.map((business) => (
                  <option key={business.id} value={business.id}>
                    {business.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ¿Qué quieres publicar?
              </label>
              <textarea
                required
                rows={4}
                className="input-field"
                placeholder="Ej: Promo de hamburguesa italiana a $5.000, delivery gratis"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                Describe tu promoción, producto o lo que quieras comunicar
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tono del mensaje
              </label>
              <div className="grid grid-cols-2 gap-2">
                {toneOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setTone(option.value)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      tone === option.value
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Plataforma
              </label>
              <div className="space-y-2">
                {platformOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setPlatform(option.value)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                      platform === option.value
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <option.icon className="w-5 h-5" />
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Generando con IA...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Generar Post
                </span>
              )}
            </button>
          </form>
        </div>

        {/* Result */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Vista previa
          </h2>

          {!generatedPost ? (
            <div className="text-center py-12 text-gray-500">
              <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>El contenido generado aparecerá aquí</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-primary-50 to-orange-50 p-6 rounded-xl">
                <p className="text-gray-900 whitespace-pre-wrap leading-relaxed">
                  {generatedPost.content}
                </p>
                
                {generatedPost.hashtags && (
                  <div className="mt-4 pt-4 border-t border-primary-200">
                    <p className="text-primary-700">
                      {generatedPost.hashtags}
                    </p>
                  </div>
                )}
              </div>

              {generatedPost.suggestions && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-900">
                    💡 {generatedPost.suggestions}
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={handleCopy}
                  className="flex-1 btn-secondary flex items-center justify-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  Copiar
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Guardar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
