import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import CounterPage from "./pages/CounterPage.jsx";
import CrmPage from "./pages/CrmPage.jsx";
import CustomerDetailsPage from "./pages/CustomerDetailsPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import TopicsPage from "./pages/TopicsPage.jsx";
import UserDetailsPage from "./pages/UserDetailsPage.jsx";
import UserCrud from "./UserCrud.jsx";

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/counter" element={<CounterPage />} />
          <Route path="/topics" element={<TopicsPage />} />
          <Route path="/crm" element={<CrmPage />} />
          <Route path="/crm/:id" element={<CustomerDetailsPage />} />
          <Route path="/users" element={<UserCrud />} />
          <Route path="/users/:id" element={<UserDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;