import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const fetchMedios = async () => {
  const response = await fetch(`${apiUrl}/api/medios`);
  if (!response.ok) {
    throw new Error('Error al obtener medios');
  }
  return response.json();
};

const updateMedio = async ({ id, medioName, url, urlsRss, interes }) => {
  const response = await fetch(`${apiUrl}/api/medios/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ medioName, url, urlsRss, interes }),
  });

  if (!response.ok) {
    throw new Error('Error al editar el medio');
  }

  return response.json();
};

export const useMedios = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['medios'],
    queryFn: fetchMedios,
    staleTime: 1000 * 60 * 60, // 1 hora de caché
  });

  const editMedioMutation = useMutation({
    mutationFn: updateMedio,
    onSuccess: (updatedMedio) => {
      queryClient.setQueryData(['medios'], (oldMedios) => {
        if (!Array.isArray(oldMedios)) return [updatedMedio];
        return oldMedios.map((medio) =>
          medio.id === updatedMedio.id ? updatedMedio : medio,
        );
      });
    },
  });
  
  return {
    medios: data || [],
    isLoading,
    error,
    editMedio: editMedioMutation.mutate,
    isEditing: editMedioMutation.isLoading,
    editError: editMedioMutation.error,
    editSuccess: editMedioMutation.isSuccess,
  };
};

