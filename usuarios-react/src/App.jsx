import { useState, useEffect } from 'react';
import './App.css';

function App() {

  // REGISTRO
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // LISTA USUARIOS
  const [usuarios, setUsuarios] = useState([]);

  // LOGIN
  const [loginUsuario, setLoginUsuario] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // SESION
  const [usuarioLogueado, setUsuarioLogueado] = useState(null);

  // MOSTRAR REGISTRO
  const [mostrarRegistro, setMostrarRegistro] = useState(false);

  // EDICION
  const [modoEdicion, setModoEdicion] = useState(false);
  const [idUsuarioEditando, setIdUsuarioEditando] = useState(null);

  // CARGAR USUARIOS
  useEffect(() => {
    obtenerUsuarios();
  }, []);

  // OBTENER USUARIOS
  const obtenerUsuarios = async () => {

    try {

      const respuesta = await fetch(
        'http://localhost:3000/users'
      );

      const data = await respuesta.json();

      setUsuarios(data.users);

    } catch (error) {

      console.log(error);
    }
  };

  // GUARDAR USUARIO
  const guardarUsuario = async () => {

    if (
      nombre.trim() === '' ||
      apellido.trim() === '' ||
      telefono.trim() === '' ||
      email.trim() === '' ||
      password.trim() === ''
    ) {
      alert('Complete todos los campos');
      return;
    }

    const nuevoUsuario = {
      nombre,
      apellido,
      telefono,
      email,
      password
    };

    try {

      await fetch('http://localhost:3000/users', {

        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify(nuevoUsuario)
      });

      alert('Usuario registrado');

      obtenerUsuarios();

      limpiarFormulario();

      setMostrarRegistro(false);

    } catch (error) {

      console.log(error);
    }
  };

  // LOGIN
  const iniciarSesion = () => {

    const usuarioEncontrado = usuarios.find(
      usuario =>
        usuario.email === loginUsuario &&
        usuario.password === loginPassword
    );

    if (usuarioEncontrado) {

      alert('Bienvenido ' + usuarioEncontrado.nombre);

      setUsuarioLogueado(usuarioEncontrado);

    } else {

      alert('Correo o contraseña incorrectos');
    }
  };

  // CERRAR SESION
  const cerrarSesion = () => {

    setUsuarioLogueado(null);

    setLoginUsuario('');
    setLoginPassword('');
  };

  // ELIMINAR
  const eliminarUsuario = async (id) => {

    try {

      await fetch(`http://localhost:3000/users/${id}`, {

        method: 'DELETE'
      });

      obtenerUsuarios();

    } catch (error) {

      console.log(error);
    }
  };

  // EDITAR
  const editarUsuario = (usuario) => {

    setNombre(usuario.nombre);
    setApellido(usuario.apellido);
    setTelefono(usuario.telefono);
    setEmail(usuario.email);
    setPassword(usuario.password);

    setModoEdicion(true);

    setIdUsuarioEditando(usuario._id || usuario.id);

    setMostrarRegistro(true);
  };

  // ACTUALIZAR
  const actualizarUsuario = async () => {

    const usuarioActualizado = {
      nombre,
      apellido,
      telefono,
      email,
      password
    };

    try {

      await fetch(
        `http://localhost:3000/users/${idUsuarioEditando}`,
        {

          method: 'PUT',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify(usuarioActualizado)
        }
      );

      alert('Usuario actualizado');

      obtenerUsuarios();

      limpiarFormulario();

      setModoEdicion(false);

      setIdUsuarioEditando(null);

      setMostrarRegistro(false);

    } catch (error) {

      console.log(error);
    }
  };

  // CANCELAR
  const cancelarEdicion = () => {

    limpiarFormulario();

    setModoEdicion(false);

    setIdUsuarioEditando(null);

    setMostrarRegistro(false);
  };

  // LIMPIAR
  const limpiarFormulario = () => {

    setNombre('');
    setApellido('');
    setTelefono('');
    setEmail('');
    setPassword('');
  };

  return (

    <div className="contenedor">

      <h1>Sistema de Usuarios</h1>

      {
        !usuarioLogueado ? (

          <>
            {
              !mostrarRegistro ? (

                <div className="formulario">

                  <h2>Iniciar Sesión</h2>

                  <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={loginUsuario}
                    onChange={(e) => setLoginUsuario(e.target.value)}
                  />

                  <input
                    type="password"
                    placeholder="Contraseña"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />

                  <button onClick={iniciarSesion}>
                    Iniciar Sesión
                  </button>

                  <button
                    className='cancelButton'
                    onClick={() => setMostrarRegistro(true)}
                  >
                    Registrar Usuario
                  </button>

                </div>

              ) : (

                <div className="formulario">

                  <h2>
                    {
                      modoEdicion
                        ? 'Editar Usuario'
                        : 'Registrar Usuario'
                    }
                  </h2>

                  <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                  />

                  <input
                    type="text"
                    placeholder="Apellido"
                    value={apellido}
                    onChange={(e) => setApellido(e.target.value)}
                  />

                  <input
                    type="number"
                    placeholder="Telefono"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                  />

                  <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  <button
                    onClick={
                      modoEdicion
                        ? actualizarUsuario
                        : guardarUsuario
                    }
                  >
                    {
                      modoEdicion
                        ? 'Actualizar Usuario'
                        : 'Guardar Usuario'
                    }
                  </button>

                  <button
                    className='cancelButton'
                    onClick={cancelarEdicion}
                  >
                    Volver
                  </button>

                </div>
              )
            }
          </>

        ) : (

          <div className="lista">

            <h2>
              Bienvenido {usuarioLogueado.nombre}
            </h2>

            <button
              className='cancelButton'
              onClick={cerrarSesion}
            >
              Cerrar Sesión
            </button>

            <h2>Lista de Usuarios</h2>

            {
              usuarios.length === 0 ? (
                <p>No hay usuarios registrados.</p>
              ) : (

                usuarios.map((usuario) => (

                  <div
                    key={usuario._id || usuario.id}
                    className="card-usuario"
                  >

                    <p>
                      <strong>Nombre:</strong> {usuario.nombre}
                    </p>

                    <p>
                      <strong>Apellido:</strong> {usuario.apellido}
                    </p>

                    <p>
                      <strong>Telefono:</strong> {usuario.telefono}
                    </p>

                    <p>
                      <strong>Email:</strong> {usuario.email}
                    </p>

                    <button
                      className='deleteButton'
                      onClick={() =>
                        eliminarUsuario(usuario._id || usuario.id)
                      }
                    >
                      Eliminar
                    </button>

                    <button
                      onClick={() => editarUsuario(usuario)}
                    >
                      Editar
                    </button>

                  </div>
                ))
              )
            }

          </div>
        )
      }

    </div>
  );
}

export default App;