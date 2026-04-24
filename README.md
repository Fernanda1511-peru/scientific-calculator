# Calculadora Científica — React + Vite

Una calculadora científica con diseño oscuro, construida con React 18 + Vite 5.

## Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Modo desarrollo
npm run dev

# 3. Build de producción
npm run build

# 4. Preview del build
npm run preview
```

Abre http://localhost:5173 en tu navegador.

## Funciones

### Operaciones básicas
- Suma, resta, multiplicación, división
- Potencias (xʸ)
- Cambio de signo (+/−)

### Funciones científicas
- Trigonometría: sin, cos, tan (y sus inversas con INV)
- Logaritmos: log₁₀, ln (e inversas: 10ˣ, eˣ)
- Raíces: √x, ∛x
- Potencias: x², x³
- Otras: 1/x, %, |x|

### Constantes
- π (pi), e (número de Euler)

### Modos de ángulo
- DEG (grados), RAD (radianes), GRAD (gradianes)

### Memoria
- MC (limpiar), MR (recuperar), MS (guardar), M+ (sumar), M− (restar)

### Teclado
Compatible con teclado físico: dígitos, operadores, Enter (=), Backspace, Escape (AC).

## Estructura del proyecto

```
src/
├── components/
│   ├── Calculator.jsx       # Componente principal
│   ├── Calculator.module.css
│   ├── CalcButton.jsx       # Botón reutilizable
│   ├── CalcButton.module.css
│   ├── Display.jsx          # Pantalla de resultados
│   └── Display.module.css
├── hooks/
│   └── useCalculator.js     # Toda la lógica de cálculo
├── App.jsx
├── main.jsx
└── index.css                # Variables CSS globales y tema
```
