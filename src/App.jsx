import React, { useState, useEffect } from 'react';

const API_URL = "https://api.restful-api.dev/objects";

function App() {
  const [vista, setVista] = useState('get');

  const [listaObjetos, setListaObjetos] = useState([]);
  const [objetoBuscado, setObjetoBuscado] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');

  const [buscarId, setBuscarId] = useState('');
  const [formPost, setFormPost] = useState({ name: '', color: '', price: '' });
  const [formPut, setFormPut] = useState({ id: '', name: '', color: '', price: '' });
  const [deleteId, setDeleteId] = useState('');

  const cambiarPestaña = (nuevaVista) => {
    setVista(nuevaVista);
    setError('');
    setMensajeExito('');
    setObjetoBuscado(null);
  };

  const obtenerTodos = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Error al conectar con el servidor');
      const data = await response.json();
      setListaObjetos(data.slice(0, 10));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (vista === 'get') {
      obtenerTodos();
    }
  }, [vista]);

  const manejarGetById = async (e) => {
    e.preventDefault();
    if (!buscarId.trim()) {
      setError('Por favor, ingresa un ID válido.');
      return;
    }

    setLoading(true);
    setError('');
    setObjetoBuscado(null);

    try {
      const response = await fetch(`${API_URL}/${buscarId.trim()}`);
      if (!response.ok) throw new Error('No se encontró ningún objeto con ese ID.');
      const data = await response.json();
      setObjetoBuscado(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const manejarPost = async (e) => {
    e.preventDefault();

    if (!formPost.name.trim()) {
      setError('El nombre no puede estar vacío.');
      return;
    }
    if (!formPost.color.trim()) {
      setError('El color no puede estar vacío.');
      return;
    }
    if (formPost.price === '' || isNaN(formPost.price)) {
      setError('El precio debe ser un número.');
      return;
    }
    if (parseFloat(formPost.price) < 0) {
      setError('El precio no puede ser negativo.');
      return;
    }

    setLoading(true);
    setError('');
    setMensajeExito('');

    const nuevoObjeto = {
      name: formPost.name,
      data: {
        color: formPost.color,
        price: parseFloat(formPost.price) || 0
      }
    };

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoObjeto)
      });
      if (!response.ok) throw new Error('Error al crear el registro.');
      const data = await response.json();
      setMensajeExito(`Objeto creado con éxito! ID asignado: ${data.id}`);
      setFormPost({ name: '', color: '', price: '' }); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  const manejarPut = async (e) => {
    e.preventDefault();

    if (!formPut.id.trim()) {
      setError('Debes ingresar el ID del objeto a modificar.');
      return;
    }
    if (!formPut.name.trim()) {
      setError('El nombre no puede estar vacío.');
      return;
    }
    if (!formPut.color.trim()) {
      setError('El color no puede estar vacío.');
      return;
    }
    if (formPut.price === '' || isNaN(formPut.price)) {
      setError('El precio debe ser un número.');
      return;
    }
    if (parseFloat(formPut.price) < 0) {
      setError('El precio no puede ser negativo.');
      return;
    }

    setLoading(true);
    setError('');
    setMensajeExito('');

    const objetoEditado = {
      name: formPut.name,
      data: {
        color: formPut.color,
        price: parseFloat(formPut.price) || 0
      }
    };

    try {
      const response = await fetch(`${API_URL}/${formPut.id.trim()}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(objetoEditado)
      });
      if (!response.ok) throw new Error('Error al actualizar. Verifica que el ID sea correcto.');
      const data = await response.json();
      setMensajeExito(`Objeto ${data.id} actualizado con éxito!`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const manejarDelete = async (e) => {
    e.preventDefault();
    if (!deleteId.trim()) {
      setError('Por favor, ingresa el ID del objeto que deseas eliminar.');
      return;
    }

    setLoading(true);
    setError('');
    setMensajeExito('');

    try {
      const response = await fetch(`${API_URL}/${deleteId.trim()}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Error al eliminar. Es posible que el ID no exista.');
      await response.json();
      setMensajeExito(`¡El objeto con ID ${deleteId} ha sido eliminado satisfactoriamente!`);
      setDeleteId('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

return (
    <div className="container mt-4 mb-4">

      <h2 className="text-center">Consumo de API RESTful</h2>

      <div className="btn-group d-flex mb-3">
        <button onClick={() => cambiarPestaña('get')} className={"btn " + (vista === 'get' ? 'btn-primary' : 'btn-outline-primary')}>GET</button>
        <button onClick={() => cambiarPestaña('get-id')} className={"btn " + (vista === 'get-id' ? 'btn-primary' : 'btn-outline-primary')}>GET BY ID</button>
        <button onClick={() => cambiarPestaña('post')} className={"btn " + (vista === 'post' ? 'btn-primary' : 'btn-outline-primary')}>POST</button>
        <button onClick={() => cambiarPestaña('put')} className={"btn " + (vista === 'put' ? 'btn-primary' : 'btn-outline-primary')}>PUT</button>
        <button onClick={() => cambiarPestaña('delete')} className={"btn " + (vista === 'delete' ? 'btn-primary' : 'btn-outline-primary')}>DELETE</button>
      </div>

      {loading && <div className="alert alert-info">Cargando...</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      {mensajeExito && <div className="alert alert-success">{mensajeExito}</div>}

      {vista === 'get' && (
        <div>
          <h4>Lista de productos</h4>
          <button onClick={obtenerTodos} className="btn btn-secondary mb-2">Refrescar</button>

          {listaObjetos.length === 0 && !loading ? (
            <p>No hay datos</p>
          ) : (
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Color</th>
                  <th>Precio</th>
                </tr>
              </thead>
              <tbody>
                {listaObjetos.map((obj) => (
                  <tr key={obj.id}>
                    <td>{obj.id}</td>
                    <td>{obj.name}</td>
                    <td>{obj.data?.color || obj.data?.Color || 'N/A'}</td>
                    <td>{obj.data?.price || obj.data?.Price || '0'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {vista === 'get-id' && (
        <div>
          <h4>Buscar por ID</h4>
          <form onSubmit={manejarGetById}>
            <input type="text" className="form-control mb-2" placeholder="ID del objeto" value={buscarId} onChange={(e) => setBuscarId(e.target.value)} />
            <button type="submit" className="btn btn-primary mb-3">Buscar</button>
          </form>

          {objetoBuscado && (
            <div className="border p-2">
              <p>ID: {objetoBuscado.id}</p>
              <p>Nombre: {objetoBuscado.name}</p>
              <p>Color: {objetoBuscado.data?.color || objetoBuscado.data?.Color || 'N/A'}</p>
              <p>Precio: {objetoBuscado.data?.price || objetoBuscado.data?.Price || '0'}</p>
            </div>
          )}
        </div>
      )}

      {vista === 'post' && (
        <div>
          <h4>Crear objeto</h4>
          <form onSubmit={manejarPost}>
            <label>Nombre</label>
            <input type="text" className="form-control mb-2" value={formPost.name} onChange={(e) => setFormPost({...formPost, name: e.target.value})} />

            <label>Color</label>
            <input type="text" className="form-control mb-2" value={formPost.color} onChange={(e) => setFormPost({...formPost, color: e.target.value})} />

            <label>Precio</label>
            <input type="number" className="form-control mb-3" value={formPost.price} onChange={(e) => setFormPost({...formPost, price: e.target.value})} />

            <button type="submit" className="btn btn-success">Crear</button>
          </form>
        </div>
      )}

      {vista === 'put' && (
        <div>
          <h4>Editar objeto</h4>
          <p>Ingresa un ID existente para modificarlo</p>
          <form onSubmit={manejarPut}>
            <label>ID</label>
            <input type="text" className="form-control mb-2" value={formPut.id} onChange={(e) => setFormPut({...formPut, id: e.target.value})} />

            <label>Nombre</label>
            <input type="text" className="form-control mb-2" value={formPut.name} onChange={(e) => setFormPut({...formPut, name: e.target.value})} />

            <label>Color</label>
            <input type="text" className="form-control mb-2" value={formPut.color} onChange={(e) => setFormPut({...formPut, color: e.target.value})} />

            <label>Precio</label>
            <input type="number" className="form-control mb-3" value={formPut.price} onChange={(e) => setFormPut({...formPut, price: e.target.value})} />

            <button type="submit" className="btn btn-warning">Actualizar</button>
          </form>
        </div>
      )}

      {vista === 'delete' && (
        <div>
          <h4>Eliminar objeto</h4>
          <p>Esto elimina el objeto de forma permanente</p>
          <form onSubmit={manejarDelete}>
            <input type="text" className="form-control mb-3" placeholder="ID a eliminar" value={deleteId} onChange={(e) => setDeleteId(e.target.value)} />
            <button type="submit" className="btn btn-danger">Eliminar</button>
          </form>
        </div>
      )}

    </div>
  );
}

export default App;
