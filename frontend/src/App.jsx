import FormularioProducto from "./components/FormularioProducto";

function App() {
  return (
    <main>
      <header className="hero">
        <h1 className="hero__title">Gestión de Productos</h1>
        <p className="hero__subtitle">Agrega productos y visualiza los más recientes</p>
      </header>
      <FormularioProducto />
    </main>
  );
}

export default App;
