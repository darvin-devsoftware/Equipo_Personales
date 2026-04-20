import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Catalogo from './pages/Catalogo';
import BlogList from './pages/BlogList';
import BlogDetail from './pages/BlogDetail';
import ProductoDetalle from './pages/ProductoDetalle';
import Carrito from './pages/Carrito';
import Checkout from './pages/Checkout';
import Soporte from './pages/Soporte';
import Login from './pages/Login';
import Registro from './pages/Registro';
import DashboardCliente from './pages/DashboardCliente';
import CentroMando from './pages/CentroMando';
import MisPedidos from './pages/MisPedidos';
import PedidoDetalle from './pages/PedidoDetalle';
import RastreoEnvio from './pages/RastreoEnvio';
import PerfilCliente from './pages/PerfilCliente';
import ArsenalGuardado from './pages/ArsenalGuardado';
import DashboardAdmin from './pages/DashboardAdmin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="catalogo" element={<Catalogo />} />
          <Route path="producto/:id" element={<ProductoDetalle />} />
          <Route path="carrito" element={<Carrito />} />
          <Route path="blog" element={<BlogList />} />
          <Route path="blog/:id" element={<BlogDetail />} />
          <Route path="soporte" element={<Soporte />} />
          <Route path="login" element={<Login />} />
          <Route path="registro" element={<Registro />} />
          <Route path="dashboard/cliente" element={<DashboardCliente />}>
            <Route index element={<CentroMando />} />
            <Route path="pedidos" element={<MisPedidos />} />
            <Route path="pedido/:id" element={<PedidoDetalle />} />
            <Route path="rastreo/:id" element={<RastreoEnvio />} />
            <Route path="perfil" element={<PerfilCliente />} />
            <Route path="guardado" element={<ArsenalGuardado />} />
          </Route>
        </Route>
        {/* Checkout has its own layout */}
        <Route path="/checkout" element={<Checkout />} />
        {/* Admin Dashboard has its own layout too */}
        <Route path="/dashboard/admin" element={<DashboardAdmin />} />
      </Routes>
    </Router>
  );
}

export default App;
