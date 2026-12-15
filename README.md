# skills-registry

Registro de skills del ecosistema **BELENTANI / NOIACORE / PVC-U**.

## ¿Qué es

Esta carpeta documenta las reglas de higiene de proyectos del ecosistema BELENTANI.

## Estructura

- `.cursor/` — reglas de Cursor para higiene
- `.gitignore` — exclusión de metadatos del SO, bytecode Python y reportes
- `.gitleaks.toml` — reglas de detección de secretos (gitleaks)
- `hygiene.yml` — estándar de higiene de repositorio (versión 1)

## Idioma de documentación

Português > Español > English > Català

## Uso

Copiar los archivos de configuración de [belentani-forge](https://github.com/belentani7/belentani-forge#readme) a la raíz de cualquier repositorio del ecosistema BELENTANI:

```
hygiene.yml
.gitleaks.toml
.gitignore
.cursor/rules/hygiene.mdc
```

## Seguridad

Este repositorio no contiene secretos. Todas las reglas de gitleaks están diseñadas para detectar claves expuestas en otros repositorios del ecosistema y bloquearlas antes del commit.

## Licencia

MIT (código de configuración © Pedro Marcos Santos Belentani).


## 🌌 Módulo Integrado BELENTANI MAX+ (Tutor IA, Voz Humana y Terminal Win)
- **Tutor IA Adaptativo**: Asistencia pedagógica y técnica integrada.
- **Voz Humana de Artista**: Síntesis de voz con perfil Belentani (andrógino sutil, close-mic, -14 LUFS).
- **Terminal Windows 11 Simulada**: Interfaz de comandos interactiva integrada.
