# DistribuLab — Optimización de Planta mediante Algoritmos Genéticos

El proyecto está organizado en **dos entregables independientes** dentro de `codigo/`:

1. **Entregable 1 — Algoritmo Genético Independiente (`algoritmo_genetico/`)**: Motor puro en Python + CLI y pruebas, sin dependencias web ni de interfaz.
2. **Entregable 2 — Aplicación Web Dockerizada (`backend/` + `frontend/` + `docker-compose.yml`)**: API REST en Flask (que incluye su propia copia del algoritmo genético) + interfaz interactiva en React servida con Nginx.

---

## Estructura del Proyecto

```text
codigo/
├── algoritmo_genetico/                 # ENTREGABLE 1: AG independiente (Python puro + NumPy)
│   ├── data/                           # Escenarios JSON (4×4 y 3×3)
│   ├── distribulab/                    # Motor del AG, evaluador y fuerza bruta
│   ├── tests/test_ag.py                # Pruebas unitarias del AG
│   ├── requirements.txt
│   └── run_ag.py                       # Ejecutor CLI (--modo optimizar | comparar | validar)
├── backend/                            # ENTREGABLE 2A: API REST en Flask + Gunicorn
│   ├── data/
│   ├── distribulab/
│   ├── tests/test_engine_and_api.py
│   ├── app.py
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/                           # ENTREGABLE 2B: Interfaz React + Vite + Nginx
│   ├── src/
│   ├── Dockerfile
│   └── nginx.conf                      # Proxy reverso /api -> backend:5000
├── docker-compose.yml                  # Orquestación de backend (:5000) + frontend (:5173)
└── start.sh                            # Arranque local sin Docker
```

---

## Entregable 1: Cómo usar el Algoritmo Genético por separado

```bash
cd codigo
# 1. Optimización sobre la planta base 4×4 (12 áreas + 4 pasillos)
.venv/bin/python algoritmo_genetico/run_ag.py --modo optimizar --poblacion 120 --generaciones 160 --semilla 21

# 2. Comparativa multi-semilla (AG vs. Aleatoria vs. Manual)
.venv/bin/python algoritmo_genetico/run_ag.py --modo comparar --num-semillas 5

# 3. Validación con óptimo global por fuerza bruta (planta 3×3)
.venv/bin/python algoritmo_genetico/run_ag.py --modo validar
```

---

## Entregable 2: Cómo levantar Backend + Frontend con Docker

```bash
cd codigo
docker compose up --build -d
```

- **Frontend React (Nginx)**: `http://localhost:5173`
- **Backend API Flask (Gunicorn)**: `http://localhost:5000/api/health`

Para detener los contenedores:
```bash
docker compose down
```

---

## Ejecutar todas las pruebas automatizadas

```bash
cd codigo
.venv/bin/pytest algoritmo_genetico/tests backend/tests -v
```
