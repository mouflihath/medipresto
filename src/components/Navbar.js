import React, { useState } from 'react';
import pharmacie from '../assets/pharmacie.png';
const Navbar = ({ utilisateur, onLogout }) => {
  // État pour afficher ou cacher le petit menu du profil
  const [showMenu, setShowMenu] = useState(false);

  // On récupère l'initiale du nom (ex: "Moufliha" -> "M")
  const initiale = utilisateur?.nom ? utilisateur.nom.charAt(0).toUpperCase() : "?";

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3">
      <style>{`


        .navbar-custom {
           background-image: linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${pharmacie});
          background-size: cover;
          background-position: center;
          border-bottom: 2px solid #198754;
        }
        .navbar-brand { font-family: 'Lobster', cursive; font-size: 2rem; }
        .nav-link { font-family: 'Lobster', cursive; font-size: 1.2rem; margin: 0 15px; }
        
        /* Style du cercle de profil */
        .profile-circle {
          width: 45px;
          height: 45px;
          background-color: #198754;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          cursor: pointer;
          transition: transform 0.2s;
          position: relative;
        }
        .profile-circle:hover { transform: scale(1.1); }

        /* Petit menu d'info */
        .profile-dropdown {
          position: absolute;
          top: 55px;
          right: 0;
          background: white;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          padding: 15px;
          min-width: 200px;
          z-index: 1000;
          border: 1px solid #eee;
        }
      `}</style>

      <div className="container-fluid px-4">
        {/* LOGO */}
        <a className="navbar-brand" href="#">
          <span style={{color: '#198754', fontSize: '3rem'}}>.</span>MediPresto
        </a>

        {/* BOUTON MOBILE */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* LIENS CENTRAUX */}
        <div className="collapse navbar-collapse" id="navbarText">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item"><a className="nav-link active mx-5" href="#">Accueil</a></li>
            <li className="nav-item"><a className="nav-link mx-5" href="#">Pharmacies</a></li>
            <li className="nav-item"><a className="nav-link mx-5" href="#">Services</a></li>
            <li className="nav-item"><a className="nav-link mx-5" href="#">À propos</a></li>
          </ul>

          {/* ZONE PROFIL (À DROITE) */}
          <div className="position-relative">
            <div className="profile-circle" onClick={() => setShowMenu(!showMenu)}>
              {initiale}
            </div>

            {/* Menu qui apparaît au clic */}
            {showMenu && (
              <div className="profile-dropdown">
                <h6 className="mb-0">{utilisateur.nom}</h6>
                <small className="text-muted">{utilisateur.email || "Utilisateur MediPresto"}</small>
                <hr />
                <p className="small text-muted mb-2">Connecté à : {utilisateur.dateConnexion || "Maintenant"}</p>
                <button 
                  onClick={onLogout} 
                  className="btn btn-danger btn-sm w-100 mt-2"
                  style={{borderRadius: '20px'}}
                >
                  Déconnexion
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;