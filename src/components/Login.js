import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import pharmacie from '../assets/pharmacie.png';

const Login = ({ onLoginSuccess }) => {
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (!isLoginMode) {
      // --- INSCRIPTION ---
      const response = await axios.post('http://127.0.0.1:8000/api/register', {
        name: nom,
        email: email,
        password: password
      });

      if (response.data.status === 'success') {
        const nomRecu = response.data.user.name;
        // SAUVEGARDE DANS LE NAVIGATEUR
        localStorage.setItem('user_name', nomRecu);
        onLoginSuccess(nomRecu);
      }
    } else {
      // --- CONNEXION RÉELLE ---
      const response = await axios.post('http://127.0.0.1:8000/api/login', {
        email: email,
        password: password
      });

      if (response.data.status === 'success') {
        const nomRecu = response.data.user.name;
        // SAUVEGARDE DANS LE NAVIGATEUR
        localStorage.setItem('user_name', nomRecu);
        onLoginSuccess(nomRecu);
      }
    }
  } catch (error) {
    alert(error.response?.data?.message || "Erreur de connexion");
  }
};

  return (
    <div className="login-container">
      <style>{`
        .login-container {
          min-height: 100vh;
          width: 100%;
          font-family: 'Lobster', cursive;
          color: whitesmoke;
          background-image: linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${pharmacie});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        h1 { font-size: 4rem; margin-bottom: 20px; }
        big { font-size: 6rem; }
        .card { background-color: transparent !important; border: none !important; }
        .form-control {
          background-color: transparent !important;
          color: whitesmoke !important;
          border: 3px solid whitesmoke !important;
        }
        .form-control::placeholder { color: rgba(255,255,255,0.7) !important; }
        .light { color: whitesmoke; text-decoration: underline; cursor: pointer; }
        .btn-success { padding: 10px 30px; font-weight: bold; }
      `}</style>

      <div className="container text-center">
        <h1><big className='text-success'>.</big>MediPresto</h1>
      </div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card shadow-lg">
              <div className="card-body">
                
                {isLoginMode ? (
                  <form onSubmit={handleSubmit} autoComplete="on">
                    <h2 className="text-center mb-4 text-white">Se connecter</h2>
                    <div className="mb-3">
                      <label className="form-label text-white">Email</label>
                      <input 
                        type="email" className="form-control" placeholder="email@exemple.com" required 
                        value={email} onChange={(e) => setEmail(e.target.value)} 
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label text-white">Mot de passe</label>
                      <div className="input-group">
                        <input 
                          type={showPassword ? "text" : "password"} className="form-control" required 
                          value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" // On désactive ici
                        />
                        <button className="btn btn-outline-light" type="button" onClick={() => setShowPassword(!showPassword)}>
                          {showPassword ? "Voir" : "Cacher"}
                        </button>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-4">
                      <button type="submit" className="btn btn-success">Se connecter</button>
                      <span className="light" onClick={() => setIsLoginMode(false)}>Créer un compte</span>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleSubmit} autoComplete="off">
                    <h2 className="text-center mb-4 text-white">Créer un compte</h2>
                    <div className="mb-3">
                      <label className="form-label text-white">Nom complet</label>
                      <input 
                        type="text" className="form-control" placeholder="Jean Dupont" required 
                        value={nom} onChange={(e) => setNom(e.target.value)} 
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label text-white">Email</label>
                      <input 
                        type="email" className="form-control" placeholder="email@exemple.com" required 
                        value={email} onChange={(e) => setEmail(e.target.value)} 
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label text-white">Mot de passe</label>
                      <input 
                        type="password" 
                        className="form-control" 
                        required 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        autoComplete="new-password"
                      />
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-4">
                      <button type="submit" className="btn btn-success">S'inscrire</button>
                      <span className="light" onClick={() => setIsLoginMode(true)}>Se connecter</span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;