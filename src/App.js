
import './App.css';
import Login from './components/Login';
import Navbar from './components/Navbar';
import React, { useState, useEffect } from 'react';
function App() {
  // 1. États pour la connexion et l'utilisateur
  const [estConnecte, setEstConnecte] = useState(false);
  const [utilisateur, setUtilisateur] = useState(null);

  // --- NOUVEAU : Récupérer la session au démarrage ---
  useEffect(() => {
    const nomSauvegarde = localStorage.getItem('user_name');
    if (nomSauvegarde) {
      setUtilisateur({ nom: nomSauvegarde });
      setEstConnecte(true);
    }
  }, []);

  // 2. Fonction pour gérer la réussite de la connexion
  const gererConnexion = (nomVenuDuLogin) => {
    setUtilisateur({
      nom: nomVenuDuLogin,
      dateConnexion: new Date().toLocaleTimeString()
    });
    setEstConnecte(true);
  };

  // --- NOUVEAU : Fonction de déconnexion ---
  const deconnexion = () => {
    localStorage.removeItem('user_name'); // On vide l'armoire
    setUtilisateur(null);
    setEstConnecte(false);
  };

  // 3. Affichage conditionnel
  return (
    <div className="App">
      {!estConnecte ? (
        // Si PAS connecté : on montre la page de Login
        <Login onLoginSuccess={gererConnexion} />
      ) : (
        // Si CONNECTÉ : on montre le site avec la Navbar
        <>
          {/* On passe la fonction de déconnexion à la Navbar */}
          <Navbar utilisateur={utilisateur} onLogout={deconnexion} />
          
          <div className="container mt-5 text-center">
            <div className="card p-5 shadow-sm border-0" style={{borderRadius: '20px'}}>
              <h1 style={{color: '#2d3436', fontFamily: 'Lobster, cursive'}}>
                Bienvenue, {utilisateur.nom} !
              </h1>
              <p className="text-muted">Votre santé est notre priorité. Commencez par rechercher une pharmacie.</p>
              
              <div className="d-flex justify-content-center gap-3 mt-3">
                <button className="btn btn-success px-4">Voir les pharmacies</button>
                <button onClick={deconnexion} className="btn btn-outline-danger px-4">Déconnexion</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
export default App;
                   