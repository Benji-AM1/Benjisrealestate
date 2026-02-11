import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ListingsPage } from './pages/ListingsPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { LandlordDashboardPage } from './pages/LandlordDashboardPage';
import { TenantDashboardPage } from './pages/TenantDashboardPage';
import { RoleGatePage } from './pages/RoleGatePage';

export const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/listings" element={<ListingsPage />} />
        <Route path="/property/:id" element={<PropertyDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route
          path="/dashboard/landlord"
          element={<RoleGatePage role="landlord"><LandlordDashboardPage /></RoleGatePage>}
        />
        <Route
          path="/dashboard/tenant"
          element={<RoleGatePage role="tenant"><TenantDashboardPage /></RoleGatePage>}
        />
      </Route>
    </Routes>
  </BrowserRouter>
);
