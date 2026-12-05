'use client';

import { useEffect, useState } from 'react';
import { pedir } from './api';

export function useCarreras() {
  const [carreras, setCarreras] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    pedir('careers')
      .then((d) => setCarreras(d.carreras))
      .catch((e) => setError(e.message));
  }, []);

  return { carreras, error };
}
