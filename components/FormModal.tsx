// components/FormModal.tsx
import { useForm } from "react-hook-form";
import { useEffect } from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  defaultValues?: any;
};
// Funcion FormModal que recibe los cuatro parametros descritos en page.tsx
export default function FormModal({ isOpen, onClose, onSubmit, defaultValues }: Props) {
  const { register, handleSubmit, reset } = useForm({ defaultValues });

  // Cada vez que llegan nuevos valores iniciales al formulario, el useEffect llama a reset()
  // para actualizar los campos con esos valores.
  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  // Guarda los datos, limpia el formulario y cierra el modal después del envío
  const handleFormSubmit = (data: any) => {
    onSubmit(data); // Llama a la función que viene como prop desde afuera del componente.
        // Si estamos creando, agregará un nuevo usuario.
        // Si estamos editando, actualizará el usuario.
        // Es la función que realmente guarda los datos.

    reset(); // Limpia el formulario dejando todos los campos en blanco.

    onClose(); // Cierra el modal y actualiza los estados
  };

  if (!isOpen) return null;  // Evita que el componente se renderice cuando el modal está cerrado.

  // Renderiza el formulario para agregar o modificar
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-lg w-96 p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
          {defaultValues?.id ? "Editar Usuario" : "Agregar Usuario"}
        </h2>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-3">
          <input {...register("name", { required: true })} placeholder="Nombre"
            className="border rounded px-3 py-2 w-full focus:ring focus:ring-blue-300" />
          <input {...register("email", { required: true })} placeholder="Email"
            className="border rounded px-3 py-2 w-full focus:ring focus:ring-blue-300" />
          <input {...register("phone", { required: true })} placeholder="Teléfono"
            className="border rounded px-3 py-2 w-full focus:ring focus:ring-blue-300" />
          <input {...register("career", { required: true })} placeholder="Carrera"
            className="border rounded px-3 py-2 w-full focus:ring focus:ring-blue-300" />
          <input type="date" {...register("birthdate", { required: true })}
            className="border rounded px-3 py-2 w-full focus:ring focus:ring-blue-300" />

          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose}
              className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded">
              Cancelar
            </button>
            <button type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
