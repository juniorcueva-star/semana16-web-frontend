import { useId } from 'react';

// Menú desplegable con su etiqueta y su error.
export default function Selector({ etiqueta, error, children, ...props }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-niebla mb-1 block text-xs tracking-wide">
        {etiqueta}
      </label>
      <select
        id={id}
        className="campo"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      >
        {children}
      </select>
      {error ? (
        <p id={`${id}-error`} className="text-reservada mt-1 text-xs">
          {error}
        </p>
      ) : null}
    </div>
  );
}
