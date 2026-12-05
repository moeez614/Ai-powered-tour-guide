import { lazy, Suspense } from "react";
import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import "./App.css";

import Loader from "./components/Loader";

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
const BlogArticle = lazy(() => import("./pages/BlogArticle"));
const Login = lazy(() => import("./pages/Login"));

import Signup from "./pages/Signup";
import VerifyEmail from "./pages/VerifyEmail";
import CompleteProfile from "./pages/CompleteProfile";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import AuthenticatedRoute from "./components/AuthenticatedRoute";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            <Suspense fallback={<Loader />}>
                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/blogs" element={<Blogs />} />

                    <Route
                        path="/blogs/:slug"
                        element={<BlogArticle />}
                    />

                    <Route path="/login" element={<Login />} />

                    <Route path="/signup" element={<Signup />} />

                    <Route path="/verify-email" element={<VerifyEmail />} />

                    <Route path="/forgot-password" element={<ForgotPassword />} />

                    <Route path="/reset-password" element={<ResetPassword />} />

                    <Route element={<AuthenticatedRoute />}>
                        <Route
                            path="/complete-profile"
                            element={<CompleteProfile />}
                        />
                    </Route>

                    <Route element={<ProtectedRoute />}>
                        {/* Protected pages go here */}
                    </Route>
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}

export default App;