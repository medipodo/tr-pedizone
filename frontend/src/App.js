import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

// BACKEND_URL ve API tanımlamaları muhtemelen uygulamanın gerçek API'si için gerekli.
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Bu, uygulamanın ana bileşeni olmalı. Emergent şablonuna ait her şeyi kaldırıyorum.
const Home = () => {
  const helloWorldApi = async () => {
    try {
      // API çağrısı muhtemelen uygulamanın bir parçası, bu yüzden koruyorum.
      const response = await axios.get(`${API}/`);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  useEffect(() => {
    helloWorldApi();
  }, []);

  // Buraya Pedizone uygulamasının gerçek içeriği gelmeli.
  // Şu an için sadece temiz bir placeholder bırakıyorum.
  return (
    <div className="App-container">
      <header className="App-header">
        <h1>Pedizone Uygulaması</h1>
        <p>Uygulamanın içeriği burada render edilecek.</p>
      </header>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
