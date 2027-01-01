#!/usr/bin/env bash
# GitHub apaga las tareas programadas de un repositorio público que pasa 60 días sin cambios, también la que evita que Supabase se pause.
# Si el último cambio tiene 25 días o más, apunta la fecha en docs/latido.txt. Con cambios recientes no hace nada.
# Lo sube el permiso de la propia tarea: GitHub no lanza otra publicación por eso, así que la web no se toca.
set -euo pipefail
dias=$(( ($(date +%s) - $(git log -1 --format=%ct)) / 86400 ))
echo "Último cambio: hace $dias días"
if [ "$dias" -lt 25 ] && [ "${FORZAR:-}" != true ]; then echo "No hace falta"; exit 0; fi
echo "Sigue en marcha: $(date -u '+%Y-%m-%d %H:%M')" > docs/latido.txt
git add docs/latido.txt
git -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' commit -qm 'Señal de vida: las tareas automáticas siguen en marcha'
git push -q origin HEAD:main
echo "Señal dejada"
