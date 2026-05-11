from typing import Optional
import google.generativeai as genai

from app.core.config import settings


class GeminiService:
    """Servicio para interactuar con Google Gemini API"""
    
    def __init__(self):
        if settings.GEMINI_API_KEY:
            genai.configure(api_key=settings.GEMINI_API_KEY)
            self.model = genai.GenerativeModel('gemini-pro')
        else:
            self.model = None
    
    async def generate_post_content(
        self,
        prompt: str,
        business_name: str,
        business_type: str,
        tone: str = "amigable",
        include_hashtags: bool = True,
        platform: str = "ambos"
    ) -> dict:
        """
        Genera contenido para post de redes sociales usando Gemini
        
        Args:
            prompt: El texto base del usuario
            business_name: Nombre del negocio
            business_type: Tipo de negocio
            tone: Tono del mensaje
            include_hashtags: Si incluir hashtags
            platform: Instagram, Facebook o ambos
        
        Returns:
            dict con 'content', 'hashtags', 'suggestions'
        """
        
        if not self.model:
            return self._generate_fallback_content(prompt, business_name, include_hashtags)
        
        full_prompt = f"""Eres un experto en marketing digital para pymes en Chile.

Negocio: {business_name}
Tipo: {business_type}
Tono: {tone}
Plataforma: {platform}

Crea una publicación atractiva para redes sociales sobre: {prompt}

Reglas:
- Usa emojis relevantes
- Lenguaje chileno cercano
- Incluye llamado a la acción
- Precios en formato chileno ($5.000)
- Máximo 150 palabras"""

        if include_hashtags:
            full_prompt += "\n- Incluye 5-10 hashtags relevantes al final"
        
        try:
            response = self.model.generate_content(full_prompt)
            generated_text = response.text.strip()
            
            # Separar contenido y hashtags
            content = generated_text
            hashtags = ""
            
            if include_hashtags and "#" in generated_text:
                parts = generated_text.split("\n\n")
                for i, part in enumerate(parts):
                    if "#" in part:
                        content = "\n\n".join(parts[:i])
                        hashtags = part
                        break
            
            return {
                "content": content.strip(),
                "hashtags": hashtags.strip() if hashtags else None,
                "suggestions": "💡 Tip: Publica en horarios de mayor actividad (12-14h y 19-21h)"
            }
            
        except Exception as e:
            return self._generate_fallback_content(prompt, business_name, include_hashtags)
    
    def _generate_fallback_content(
        self,
        prompt: str,
        business_name: str,
        include_hashtags: bool = True
    ) -> dict:
        """Genera contenido básico si falla la API"""
        
        content = f"✨ ¡Nuevo en {business_name}!\n\n"
        content += f"{prompt} 🎉\n\n"
        content += "¡Aprovecha esta oportunidad! 🚀\n"
        content += "Contáctanos para más detalles 📲"
        
        hashtags = None
        if include_hashtags:
            hashtags = "#Chile #Emprendimiento #Oferta #Promoción"
        
        return {
            "content": content,
            "hashtags": hashtags,
            "suggestions": "API de Gemini no disponible. Usando contenido por defecto."
        }
    
    async def analyze_sales_trend(self, sales_data: list) -> dict:
        """Analiza tendencias de ventas y da recomendaciones"""
        
        if not self.model:
            return {"analysis": "Servicio de análisis no disponible"}
        
        prompt = f"""Analiza estos datos de ventas y proporciona insights accionables:

Datos: {sales_data}

Proporciona:
1. Tendencia general
2. Días con mejor rendimiento
3. Recomendaciones concretas para aumentar ventas
4. Ideas de promociones

Respuesta en español de Chile, formato claro y accionable."""
        
        try:
            response = self.model.generate_content(prompt)
            return {
                "analysis": response.text.strip(),
                "recommendations_count": 3
            }
        except Exception as e:
            return {"analysis": "Error al analizar datos", "error": str(e)}


# Instancia global del servicio
gemini_service = GeminiService()
