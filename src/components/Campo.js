import { useId } from 'react';

export default function Campo({ etiqueta, error, ...props }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-niebla mb-1 block text-xs tracking-wide">
        {etiqueta}
      </label>
      <input
        id={id}
        className="campo"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} className="text-reservada mt-1 text-xs">
          {error}
        </p>
      ) : null}
    </div>
  );
}
