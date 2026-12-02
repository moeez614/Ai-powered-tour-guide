import { useState, useEffect, lazy ,Suspense} from 'react'
import './App.css'

// const Home = lazy(()=>import('./pages/Home'))
import Home from "./pages/Home";

function App() {
  return <Home />;
}

export default App;
