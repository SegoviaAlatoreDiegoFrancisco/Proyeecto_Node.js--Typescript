# Práctica M26 - Proyecto Node.js -> Typescript

Se configuró un proyecto TypeScript desde cero con tsconfig.json implementando clases con propiedades y metodos usando tipos específicos.

## Ejecución

El proyecto solo usa typescript con Node.js

```Shell
npm ci
npm run check
npm run build
npm start
```


## Descripción

El ejercicio consta de una función que calcule la edad de alguien a partir de su fecha de nacimiento.
La funcion hace uso de una expresion regular para validar que se cumpla con el formato que requiere la función.

```
Er = (\d{4})-(\d{2})-(\d{2})
```

También valida que la fecha actual sea menor a la de la fehca de nacimiento, para que la edad no sea negativa. 

Finalmente se prueban distintos casos de uso sin el manejo de errores para no detener el programa;  se aplica la funcion a una instancia de la clase Usuario.
