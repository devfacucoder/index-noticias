import { useQuery } from '@tanstack/react-query';

const apiUrl = import.meta.env.VITE_API_URL;

// Una sola función de fetch más flexible
const fetchNoticias = async (search, interes) => {
    const queryParams = new URLSearchParams();
    if (search) queryParams.append('search', search);
    if (interes) queryParams.append('interes', interes);

    const response = await fetch(`${apiUrl}/api/noticias/?${queryParams.toString()}`);
    
    if (!response.ok) {
        throw new Error('Error en la respuesta de la red');
    }
    
    return response.json();
}

export const useNoticias = (search = '', interes = '') => {
    // La queryKey DEBE incluir las variables de las que depende
    const { data = [], isLoading, error, isFetching } = useQuery({
        queryKey: ['noticias', search, interes], 
        queryFn: () => fetchNoticias(search, interes),
        staleTime: 5 * 60 * 1000, // 5 minutos
        keepPreviousData: true, // Mantiene datos viejos mientras se hace la petición
        enabled: !!interes, // Solo ejecutar si interes tiene valor
    });

    return {
        noticias: data,
        isLoading,
        isFetching, // Útil para mostrar un spinner pequeño mientras se actualiza la búsqueda
        error
    };
}