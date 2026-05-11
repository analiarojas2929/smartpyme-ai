from typing import Optional
import openai

from app.core.config import settings


class OpenAIService:
    """Servicio para interactuar con OpenAI API"""
    
    def __init__(self):
        if settings.OPENAI_API_KEY:
            openai.api_key = settings.OPENAI_API_KEY
    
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
        Genera contenido para post de redes sociales
        
        Args:
            prompt: El texto base del usuario (ej: "Promo hamburguesa 5000")
            business_name: Nombre del negocio
            business_type: Tipo de negocio
            tone: Tono del mensaje (amigable, profesional, juvenil, elegante)
            include_hashtags: Si incluir hashtags
            platform: Instagram, Facebook o ambos
        
        Returns:
            dict con 'content', 'hashtags', 'suggestions'
        """
        
        system_prompt = f"""Eres un experto en marketing digital para pequeñas empresas en Chile.
Tu tarea es generar contenido atractivo para redes sociales que ayude a vender más.

Características del negocio:
- Nombre: {business_name}
- Tipo: {business_type}
- Tono deseado: {tone}
- Plataforma: {platform}

Reglas:
1. Usa emojis relevantes pero no exageres
2. Incluye llamado a la acción claro
3. Usa lenguaje chileno cercano y natural
4. Los precios deben mostrarse en formato chileno ($5.000)
5. Máximo 150 palabras para Instagram, 200 para Facebook
6. Sé creativo y persuasivo
"""

        user_message = f"Crea una publicación para: {prompt}"
        
        if include_hashtags:
            user_message += "\n\nIncluye hashtags relevantes al final (máximo 10)."
        
        try:
            response = openai.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_message}
                ],
                temperature=0.8,
                max_tokens=500
            )
            
            generated_text = response.choices[0].message.content.strip()
            
            # Separar contenido y hashtags
            content = generated_text
            hashtags = ""
            
            if include_hashtags and "#" in generated_text:
                parts = generated_text.split("\n\n")
                # Buscar la parte con hashtags
                for i, part in enumerate(parts):
                    if "#" in part:
                        content = "\n\n".join(parts[:i])
                        hashtags = part
                        break
            
            return {
                "content": content.strip(),
                "hashtags": hashtags.strip() if hashtags else None,
                "suggestions": "Recuerda subir una imagen atractiva de tu producto 📸"
            }
            
        except Exception as e:
            # Si falla OpenAI, retornar contenido básico generado localmente
            return self._generate_fallback_content(prompt, business_name, include_hashtags)
    
    def _generate_fallback_content(
        self,
        prompt: str,
        business_name: str,
        include_hashtags: bool = True
    ) -> dict:
        """Genera contenido básico si falla la API"""
        
        content = f"🔥 ¡OFERTA ESPECIAL en {business_name}!\n\n"
        content += f"{prompt} 😍\n\n"
        content += "¡No te lo pierdas! 💥\n"
        content += "📞 Contáctanos para más información"
        
        hashtags = None
        if include_hashtags:
            hashtags = "#Promoción #Oferta #Chile #Local #Emprendimiento"
        
        return {
            "content": content,
            "hashtags": hashtags,
            "suggestions": "API de IA no disponible. Contenido generado localmente."
        }
    
    async def improve_product_description(
        self,
        product_name: str,
        current_description: Optional[str] = None
    ) -> str:
        """Mejora la descripción de un producto"""
        
        prompt = f"Mejora esta descripción de producto para que sea más atractiva:\n\n"
        prompt += f"Producto: {product_name}\n"
        if current_description:
            prompt += f"Descripción actual: {current_description}"
        
        try:
            response = openai.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": "Eres un experto en copywriting para productos. Crea descripciones cortas, atractivas y persuasivas en español de Chile."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,
                max_tokens=150
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            return current_description or f"Delicioso {product_name} preparado con los mejores ingredientes."


# Instancia global del servicio
openai_service = OpenAIService()
