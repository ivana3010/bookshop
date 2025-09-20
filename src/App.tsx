import Footer from '@components/molecules/Footer/Footer';
import Navbar from '@components/molecules/Navbar/Navbar';
import AboutUs from '@components/pages/AboutUs/AboutUs';
import AdminDashboard from '@components/pages/AdminDashboard/AdminDashboard';
import OrderDetailed from '@components/pages/OrderDetailed/OrderDetailed';
import OrderTrack from '@components/pages/OrderTrack/OrderTrack';
import Orders from '@components/pages/Orders/Orders';
import TermsOfService from '@components/pages/TermsOfService/TermsOfService';
import UsersBooks from '@components/pages/UsersBooks/UsersBooks';
import BookInfoPage from '@components/pages/book-info-page/BookInfoPage';
import Cart from '@components/pages/cart-page/Cart';
import CataloguePage from '@components/pages/catalogue-page/CataloguePage';
import { useAuth } from 'auth/AuthContext';
import type { UserRole } from 'auth/tokenUtils';
import { PAGES_ENUM } from 'constants/enums';
import { VARIANT_ENUM } from 'constants/enums';
import type { JSX } from 'react';
import { Navigate, Route, Routes } from 'react-router';

import './index.css';

interface IProtectedRouteProps {
  children: JSX.Element;
  allowedRoles?: UserRole[];
}

const ProtectedRoute: React.FC<IProtectedRouteProps> = ({ children, allowedRoles }: IProtectedRouteProps) => {
  const { isAuthenticated, role, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  const isAllowed = !allowedRoles || (role && allowedRoles.includes(role));

  if (!isAuthenticated || !isAllowed) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  return (
    <div className="wrapper">
      <header>
        <Navbar />
      </header>

      <main>
        <Routes>
          <Route index element={<CataloguePage />} />
          <Route path={PAGES_ENUM.CART} element={<Cart />} />
          <Route path={PAGES_ENUM.CATALOGUE} element={<CataloguePage />} />
          <Route path={PAGES_ENUM.ABOUT_US} element={<AboutUs />} />
          <Route path={PAGES_ENUM.DELIVERY_PAYMENT} element={<CataloguePage />} />
          <Route path={PAGES_ENUM.TERMS_OF_SERVICES} element={<TermsOfService />} />
          <Route path={PAGES_ENUM.REFUNDS} element={<CataloguePage />} />

          <Route
            path={PAGES_ENUM.CHECKOUT}
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <CataloguePage />
              </ProtectedRoute>
            }
          />
          <Route path={PAGES_ENUM.BOOK_INFO} element={<BookInfoPage />} />
          <Route
            path={PAGES_ENUM.ORDERS}
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route
            path={PAGES_ENUM.ORDER_DETAILED}
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <OrderDetailed />
              </ProtectedRoute>
            }
          />
          <Route
            path={PAGES_ENUM.TRACK_ORDER}
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <OrderTrack />
              </ProtectedRoute>
            }
          />
          <Route
            path={PAGES_ENUM.WISHLIST}
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <UsersBooks variant={VARIANT_ENUM.WISHLIST} />
              </ProtectedRoute>
            }
          />
          <Route
            path={PAGES_ENUM.PENDING_BOOKS}
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <UsersBooks variant={VARIANT_ENUM.PENDING} />
              </ProtectedRoute>
            }
          />
          <Route
            path={PAGES_ENUM.LIBRARY}
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <UsersBooks variant={VARIANT_ENUM.LIBRARY} />
              </ProtectedRoute>
            }
          />
          <Route
            path={PAGES_ENUM.ADMIN}
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<span>No match</span>} />
        </Routes>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default App;
