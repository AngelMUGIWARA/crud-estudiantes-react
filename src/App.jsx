import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import './App.css';

const STORAGE_KEY = 'crud_estudiantes';

const camposVacios = {
  nombre: '',
  matricula: '',
  carrera: '',
  correo: '',
  semestre: '',
};

function validarCorreo(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

function App() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [form, setForm] = useState(camposVacios);
  const [editandoId, setEditandoId] = useState(null);
  const [errores, setErrores] = useState({});

  // Cargar desde localStorage al iniciar
  useEffect(() => {
    const datos = localStorage.getItem(STORAGE_KEY);
    if (datos) {
      setEstudiantes(JSON.parse(datos));
    }
  }, []);

  // Guardar en localStorage cada vez que cambia la lista
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estudiantes));
  }, [estudiantes]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrores((prev) => ({ ...prev, [name]: '' }));
  }

  function validarFormulario() {
    const nuevosErrores = {};
    if (!form.nombre.trim()) nuevosErrores.nombre = 'El nombre es obligatorio.';
    if (!form.matricula.trim()) nuevosErrores.matricula = 'La matrícula es obligatoria.';
    if (!form.carrera.trim()) nuevosErrores.carrera = 'La carrera es obligatoria.';
    if (!form.correo.trim()) {
      nuevosErrores.correo = 'El correo es obligatorio.';
    } else if (!validarCorreo(form.correo)) {
      nuevosErrores.correo = 'El correo no tiene un formato válido.';
    }
    if (!form.semestre.trim()) nuevosErrores.semestre = 'El semestre es obligatorio.';
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validarFormulario()) {
      Swal.fire({
        icon: 'error',
        title: 'Formulario incompleto',
        text: 'Por favor completa todos los campos correctamente.',
        confirmButtonColor: '#2563eb',
      });
      return;
    }

    if (editandoId !== null) {
      setEstudiantes((prev) =>
        prev.map((est) =>
          est.id === editandoId ? { ...form, id: editandoId } : est
        )
      );
      Swal.fire({
        icon: 'success',
        title: '¡Actualizado!',
        text: 'El estudiante fue actualizado correctamente.',
        confirmButtonColor: '#2563eb',
        timer: 2000,
        timerProgressBar: true,
      });
    } else {
      const nuevo = { ...form, id: Date.now() };
      setEstudiantes((prev) => [...prev, nuevo]);
      Swal.fire({
        icon: 'success',
        title: '¡Registrado!',
        text: 'El estudiante fue registrado correctamente.',
        confirmButtonColor: '#2563eb',
        timer: 2000,
        timerProgressBar: true,
      });
    }

    setForm(camposVacios);
    setEditandoId(null);
    setErrores({});
  }

  function handleEditar(estudiante) {
    setForm({
      nombre: estudiante.nombre,
      matricula: estudiante.matricula,
      carrera: estudiante.carrera,
      correo: estudiante.correo,
      semestre: estudiante.semestre,
    });
    setEditandoId(estudiante.id);
    setErrores({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleEliminar(id) {
    const resultado = await Swal.fire({
      icon: 'warning',
      title: '¿Eliminar estudiante?',
      text: 'Esta acción no se puede deshacer.',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
    });
    if (!resultado.isConfirmed) return;
    setEstudiantes((prev) => prev.filter((est) => est.id !== id));
    Swal.fire({
      icon: 'success',
      title: '¡Eliminado!',
      text: 'El estudiante fue eliminado correctamente.',
      confirmButtonColor: '#2563eb',
      timer: 2000,
      timerProgressBar: true,
    });
  }

  function handleCancelar() {
    setForm(camposVacios);
    setEditandoId(null);
    setErrores({});
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎓 CRUD Estudiantes</h1>
        <p className="app-subtitle">Gestión de registros académicos</p>
      </header>

      {/* Formulario */}
      <section className="form-card">
        <h2>{editandoId !== null ? '✏️ Editar Estudiante' : '➕ Nuevo Estudiante'}</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="campo">
              <label htmlFor="nombre">Nombre completo</label>
              <input
                id="nombre"
                type="text"
                name="nombre"
                placeholder="Ej. Juan Pérez García"
                value={form.nombre}
                onChange={handleChange}
                className={errores.nombre ? 'input-error' : ''}
              />
              {errores.nombre && <span className="error-msg">{errores.nombre}</span>}
            </div>

            <div className="campo">
              <label htmlFor="matricula">Matrícula</label>
              <input
                id="matricula"
                type="text"
                name="matricula"
                placeholder="Ej. 2023001"
                value={form.matricula}
                onChange={handleChange}
                className={errores.matricula ? 'input-error' : ''}
              />
              {errores.matricula && <span className="error-msg">{errores.matricula}</span>}
            </div>

            <div className="campo">
              <label htmlFor="carrera">Carrera</label>
              <input
                id="carrera"
                type="text"
                name="carrera"
                placeholder="Ej. Ingeniería en Sistemas"
                value={form.carrera}
                onChange={handleChange}
                className={errores.carrera ? 'input-error' : ''}
              />
              {errores.carrera && <span className="error-msg">{errores.carrera}</span>}
            </div>

            <div className="campo">
              <label htmlFor="correo">Correo electrónico</label>
              <input
                id="correo"
                type="email"
                name="correo"
                placeholder="Ej. juan@correo.com"
                value={form.correo}
                onChange={handleChange}
                className={errores.correo ? 'input-error' : ''}
              />
              {errores.correo && <span className="error-msg">{errores.correo}</span>}
            </div>

            <div className="campo">
              <label htmlFor="semestre">Semestre</label>
              <input
                id="semestre"
                type="number"
                name="semestre"
                placeholder="Ej. 4"
                min="1"
                max="12"
                value={form.semestre}
                onChange={handleChange}
                className={errores.semestre ? 'input-error' : ''}
              />
              {errores.semestre && <span className="error-msg">{errores.semestre}</span>}
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-guardar">
              {editandoId !== null ? '💾 Actualizar' : '💾 Guardar'}
            </button>
            {editandoId !== null && (
              <button type="button" className="btn btn-cancelar" onClick={handleCancelar}>
                ✖ Cancelar
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Lista de estudiantes */}
      <section className="lista-seccion">
        <h2>📋 Lista de Estudiantes <span className="contador">({estudiantes.length})</span></h2>

        {estudiantes.length === 0 ? (
          <div className="sin-datos">
            <p>No hay estudiantes registrados aún.</p>
          </div>
        ) : (
          <div className="tabla-wrapper">
            <table className="tabla-estudiantes">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Nombre</th>
                  <th>Matrícula</th>
                  <th>Carrera</th>
                  <th>Correo</th>
                  <th>Semestre</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {estudiantes.map((est, index) => (
                  <tr key={est.id} className={editandoId === est.id ? 'fila-editando' : ''}>
                    <td data-label="#">{index + 1}</td>
                    <td data-label="Nombre">{est.nombre}</td>
                    <td data-label="Matrícula">{est.matricula}</td>
                    <td data-label="Carrera">{est.carrera}</td>
                    <td data-label="Correo">{est.correo}</td>
                    <td data-label="Semestre">{est.semestre}</td>
                    <td data-label="Acciones" className="acciones">
                      <button
                        className="btn btn-editar"
                        onClick={() => handleEditar(est)}
                        title="Editar"
                      >
                        ✏️ Editar
                      </button>
                      <button
                        className="btn btn-eliminar"
                        onClick={() => handleEliminar(est.id)}
                        title="Eliminar"
                      >
                        🗑️ Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <footer className="app-footer">
        <p>CRUD Estudiantes — Proyecto Escolar &copy; 2025</p>
      </footer>
    </div>
  );
}

export default App;
