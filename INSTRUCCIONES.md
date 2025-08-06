# 📝 INSTRUCCIONES PARA MODIFICAR LAS FRASES DE AMOR

## 🎯 Cómo Agregar Nuevas Frases

### 1. **Modificar el archivo `script.js`**

Busca la sección `const phrases = [...]` y agrega una nueva entrada:

```javascript
{
    character: "Nombre del Personaje",
    anime: "Nombre del Anime", 
    phrase: "Tu mensaje de amor aquí"
}
```

### 2. **Modificar el archivo `index.html`**

En la sección `characters-section`, agrega una nueva tarjeta:

```html
<div class="character-card" data-character="X">
    <div class="character-avatar">
        <h3>Nombre del Personaje</h3>
        <p>Nombre del Anime</p>
    </div>
</div>
```

**IMPORTANTE**: Reemplaza `X` con el número correcto (0, 1, 2, 3, 4, 5, etc.)

### 3. **Modificar el archivo `styles.css`**

Agrega estilos únicos para el personaje:

```css
.phrase-text.nombre-del-personaje {
    background: linear-gradient(135deg, rgba(R, G, B, 0.1), rgba(R, G, B, 0.1));
    border: 2px solid rgba(R, G, B, 0.3);
    animation: nombreDelPersonajeGlow 2.5s ease-in-out infinite;
}
```

Y agrega la animación correspondiente:

```css
@keyframes nombreDelPersonajeGlow {
    0%, 100% { 
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3); 
    }
    50% { 
        box-shadow: 0 10px 30px rgba(R, G, B, 0.5); 
    }
}
```

## 🎨 Colores Sugeridos por Personaje

- **Escanor**: Dorado `rgba(255, 215, 0, ...)`
- **Meliodas**: Azul `rgba(102, 126, 234, ...)`
- **Subaru**: Rosa/Rojo `rgba(255, 107, 157, ...)`
- **Personaje 4**: Púrpura `rgba(138, 43, 226, ...)`
- **Personaje 5**: Verde `rgba(0, 255, 127, ...)`
- **Personaje 6**: Naranja `rgba(255, 165, 0, ...)`

## 📋 Ejemplo Completo

Si quieres agregar a **Naruto**:

### En `script.js`:
```javascript
{
    character: "Naruto Uzumaki",
    anime: "Naruto",
    phrase: "Te amo más que a mis ramen favoritos. Eres mi razón para ser más fuerte cada día."
}
```

### En `index.html`:
```html
<div class="character-card" data-character="6">
    <div class="character-avatar">
        <h3>Naruto Uzumaki</h3>
        <p>Naruto</p>
    </div>
</div>
```

### En `styles.css`:
```css
.phrase-text.naruto-uzumaki {
    background: linear-gradient(135deg, rgba(255, 165, 0, 0.1), rgba(255, 69, 0, 0.1));
    border: 2px solid rgba(255, 165, 0, 0.3);
    animation: narutoUzumakiGlow 2.5s ease-in-out infinite;
}

@keyframes narutoUzumakiGlow {
    0%, 100% { box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3); }
    50% { box-shadow: 0 10px 30px rgba(255, 165, 0, 0.5); }
}
```

## ⚠️ Notas Importantes

1. **Nombres de clase**: Los nombres de personaje se convierten automáticamente a minúsculas y los espacios se reemplazan con guiones
2. **Numeración**: Los `data-character` deben ser números consecutivos (0, 1, 2, 3...)
3. **Colores**: Usa colores que representen al personaje o anime
4. **Backup**: Siempre haz una copia de seguridad antes de modificar

## 🚀 Frases Actuales

1. **Escanor** - Nanatsu no Taizai
2. **Meliodas** - Nanatsu no Taizai  
3. **Subaru Natsuki** - Re:Zero
4. **Personaje 4** - Anime 4 (PENDIENTE)
5. **Personaje 5** - Anime 5 (PENDIENTE)
6. **Personaje 6** - Anime 6 (PENDIENTE)

¡Ahora puedes personalizar todas las frases fácilmente! 💖 