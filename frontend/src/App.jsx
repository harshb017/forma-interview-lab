import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import PracticeStudio from "./pages/PracticeStudio";
import Progress from "./pages/Progress";
import Resources from "./pages/Resources";
import Auth from "./pages/Auth";
function Protected({children}){const {user,loading}=useAuth();if(loading)return <div className="loading-screen">Getting your space ready…</div>;return user?children:<Navigate to="/login" replace/>;}
export default function App(){return <Routes><Route path="/login" element={<Auth mode="login"/>}/><Route path="/signup" element={<Auth mode="signup"/>}/><Route element={<Protected><Layout/></Protected>}><Route path="/" element={<Dashboard/>}/><Route path="/practice" element={<PracticeStudio/>}/><Route path="/progress" element={<Progress/>}/><Route path="/resources" element={<Resources/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes>;}
