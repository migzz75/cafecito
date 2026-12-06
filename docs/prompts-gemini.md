# Prompts para Gemini (con Google Maps activado)

Gemini sirve para **descubrir** y **valorar el encaje**; todo lo que devuelva se comprueba después
(Google Maps para ubicación y nota, el perfil de Instagram para la cuenta). Cambia `{CIUDAD}` y la lista.

## 1. Descubrir cafeterías de una ciudad nueva

```text
Eres un experto en cafeterías de {CIUDAD}. Usa Google Maps para comprobar cada dato.

Quiero las MEJORES cafeterías de {CIUDAD} y alrededores cercanos para gente joven (18-30 años): cafés de
especialidad, sitios bonitos para la foto, sitios para ir a trabajar con portátil, y sitios con cinnamon
rolls, matcha o tartas buenas. Valora el ENCAJE con gente joven (que tengan rollo, que vaya gente joven),
no solo la nota: nada de cafeterías de paso, de señores o cadenas sin gracia.

Criterios obligatorios: abierta hoy; nota de Google 4,3 o más con al menos 50 reseñas (salvo clásicos
imprescindibles de la ciudad con más de 1.000 reseñas); cafetería, café de especialidad, panadería-cafetería
o brunch (no bares de copas ni restaurantes).

Devuélveme SOLO un JSON (array, máximo 40), de mejor a peor:
{ "nombre": "", "direccion": "calle y número", "barrio": "", "nota_google": 0.0, "resenas_google": 0,
  "instagram": "usuario sin @ o null", "etiquetas": [], "por_que_mola": "una frase corta e informal" }

Etiquetas (solo estas, y solo si estás seguro): especialidad, canela, matcha, avena, iced, tartaqueso,
cookies, portatil, terraza, insta, brunch, vegano, singluten, bolleria, tranquilo, clasico.
No inventes nada: si no lo sabes, null.
```

## 2. Instagram de un listado

```text
Para cada cafetería de esta lista de {CIUDAD}, dime su cuenta OFICIAL de Instagram y valora si su
Instagram tiene rollo para gente joven (estética cuidada, publica a menudo, producto que apetece fotografiar).

{LISTA: nombre — dirección (barrio), una por línea}

Devuélveme SOLO un JSON (array) con:
{ "nombre": "", "instagram": "usuario sin @, o null si no tiene o no estás seguro",
  "seguidores_aprox": 0, "publica_a_menudo": true, "rollo_joven": "alto | medio | bajo",
  "motivo": "una frase" }

Reglas: solo la cuenta oficial del local (no fans, no la cadena genérica si el local tiene la suya).
No inventes usuarios: si no estás seguro, null.
```

## 3. Guía de descripciones (tono Cafecito)

Fórmula, 2-3 frases y 220 caracteres como mucho, tono cercano y joven sin pasarse:

1. **Gancho**: qué lo hace especial.
2. **«Pide:»** lo que hay que probar (solo si sale de reseñas, carta o Instagram).
3. **Para qué va bien**: currar, la foto, quedar, desayunar antes de clase…
4. **Aviso útil**, solo si es cierto: horario raro, no aceptan reservas, cierra los lunes, precio alto…

Ejemplo: «Escondida en una plazoleta de Iturrama: especialidad, repostería sana sin gluten ni azúcar
refinado e iced matcha. Pide: un bowl de açaí. Para currar por la mañana; ojo, cierra a las 14:00.»

Prompt para sacar el «Pide:» y los avisos de una ciudad:

```text
Para cada cafetería de esta lista de {CIUDAD}, dime qué es lo más recomendado para pedir según sus reseñas,
su carta o su Instagram (una cosa o dos), y cualquier aviso útil y comprobable (horario raro, no reservan,
cierra algún día, es caro…). {LISTA}
Devuélveme SOLO un JSON: [{ "nombre": "", "pide": "", "aviso": "", "fuente": "reseñas | carta | instagram" }].
Si no lo sabes seguro, deja el campo vacío. No inventes.
```
