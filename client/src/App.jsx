
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

// loader
import Loader from "./components/Loader"
// Pages
const Home = lazy(() => import("./pages/Home"));
const Blogs = lazy(() => import("./pages/Blogs"));
const BlogArticle = lazy(()=> import("./pages/BlogArticle"))
const Login = lazy(() => import('./pages/Login'))
const PlanTrip = lazy(() => import("./pages/PlanTrip"));
// components
function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <Loader />
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<BlogArticle />} />
          <Route path="/login" element={<Login />} />
          <Route path="/plan-trip" element={<PlanTrip />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
