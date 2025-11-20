// Indicar que este componente debe ejecutarse en el cliente, no en el servidor.
"use client"

// Importamos algunos hooks y un componente
import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import FormModal from "../components/FormModal";

// Aquí definimos la variable User con todos los campos
type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  career: string;
  birthdate: string;
};

// Manejamos el listado de usuarios desde localStorage, controlamos si el modal está abierto 
// y guardamos qué usuario se está editando.

export default function Home() {
  // Crea un estado llamado users. Guarda y lee ese estado desde localStorage 
  // con la clave "users". users es un arreglo de usuarios (User[]).
  const [users, setUsers] = useLocalStorage<User[]>("users", []);

  // Controla si el modal está abierto o cerrado. 
  // isOpen = false significa que el modal empieza cerrado
  const [isOpen, setIsOpen] = useState(false);

  // Guarda el usuario que estamos editando.
  // Si es null, significa que no estamos editando a nadie.
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Esta función agrega o actualiza un usuario según el caso:
  // ✔ Si editingUser existe → editar usuario
  //    Recorre la lista users
  //    Encuentra el usuario con el mismo id
  //    Lo reemplaza con los datos nuevos (data)
  //    Limpia editingUser (sale del modo edición)

  // ✔ Si editingUser es null → agregar usuario
  //    Crea un usuario nuevo
  //    Le genera un id con Date.now()
  //    Lo agrega al arreglo users

  const handleAdd = (data: Omit<User, "id">) => {
    if (editingUser) {
      setUsers(users.map(u => (u.id === editingUser.id ? { ...editingUser, ...data } : u)));
      setEditingUser(null);
    } else {
      setUsers([...users, { id: Date.now(), ...data }]);
    }
  };

  // La siguiente función elimina un usuario, pero solo si el usuario confirma la acción:
  // Muestra un mensaje de confirmación con window.confirm.
  // Si el usuario cancela → se detiene y no elimina nada.
  // Si confirma → elimina del arreglo users al usuario cuyo id coincida con el recibido.

  const handleDelete = (id: number) => {
    const ok = window.confirm("¿Seguro que deseas eliminar este registro?");
    if (!ok) return; // si cancela, no elimina nada

    // Crea una nueva lista de usuarios, excluyendo (eliminando) al usuario cuyo id
    // coincide con el que se quiere borrar, y luego actualiza el estado con esa nueva lista.
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    // Despleamos algunas lineas de encabezado
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Tópicos selectos de entornos de desarrollo: Frameworks</h2>
      <h2 className="text-3xl font-bold mb-4">Unidad 3. Next.js – El Framework de React para producción</h2>
      <h2 className="text-3xl font-bold mb-4 text-blue-600">Actividad integradora 3. CRUD en Next.js</h2>

      {/* Declaramos el botón de Agregar */}
      <button
        onClick={() => setIsOpen(true)}
        className="bg-green-900 text-white px-4 py-2 rounded mb-4"
      >
        Agregar Usuario
      </button>

      {/* Mostramos Nombre, email y los botones de acción para la lista de usuarios  */}
      <table className="w-full border">
        <thead>
          <tr>
            <th className="border px-2">Nombre</th>
            <th className="border px-2">Email</th>
            <th className="border px-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td className="border px-2">{user.name}</td>
              <td className="border px-2">{user.email}</td>
              <td className="border px-2 flex gap-2">

                {/* Definimos el botón de editar y la función onClick */}
                <button
                  onClick={() => {
                    setEditingUser(user);
                    setIsOpen(true);
                  }}
                  className="bg-yellow-600 text-white px-2 py-1 rounded"
                >
                  Editar
                </button>

                {/* Definimos el botón de eliminar con su función onClick */}
                <button
                  onClick={() => handleDelete(user.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Renderizado de componente <FormModal /> enviándole cuatro props que controlan su
      funcionamiento: */}

      {/* 1. isOpen={isOpen} : Le dice al modal si debe estar abierto o cerrado.
      true → mostrar modal
      false → ocultarlo

      2️. onClose={() => { ... }} : Función que se ejecuta cuando cierras el modal.
      () => {
        setIsOpen(false);      // cierra el modal
        setEditingUser(null);  // limpia el usuario en edición
      }

      Es decir: al cerrar, salgo del modo edición y oculto el modal.

      3️. onSubmit={handleAdd} : Le pasa al modal la función que se ejecuta cuando se envía el formulario.
      El modal llamará:
      onSubmit(data);
      Y handleAdd decidirá si crea un usuario o edita uno.

      4️. defaultValues={editingUser || { name: "", email: "" }}: Define los valores iniciales del formulario.
      Si estmos editando: usa los datos del usuario (editingUser)
      Si estamos creando: usa valores vacíos       */}

      <FormModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          setEditingUser(null);
        }}
        onSubmit={handleAdd}
        defaultValues={editingUser || { name: "", email: "" }}
      />
    </div>
  );
}
