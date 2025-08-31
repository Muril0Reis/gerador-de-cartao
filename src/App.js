import React, { useState, useRef } from 'react';
import './App.css'; // Importa o arquivo de estilos

const App = () => {
  const [profile, setProfile] = useState({
    name: 'Seu Nome',
    title: 'Seu Título',
    bio: 'Sua biografia em 2-3 linhas...',
    imageUrl: 'https://placehold.co/150x150/29358f/fff?text=Foto',
    bannerUrl: 'https://placehold.co/800x200/29358f/fff?text=Banner',
  });

  const cardRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfile(prevProfile => ({
          ...prevProfile,
          [name]: e.target.result
        }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setProfile(prevProfile => ({
        ...prevProfile,
        [name]: value,
      }));
    }
  };

  const handleDownloadImage = () => {
    if (cardRef.current) {
      window.htmlToImage.toPng(cardRef.current)
      .then(function (dataUrl) {
        const link = document.createElement('a');
        link.download = 'cartao-perfil.png';
        link.href = dataUrl;
        link.click();
      })
      .catch(function (error) {
        console.error('oops, something went wrong!', error);
      });
    }
  };

  return (
    <div className="app-container">
      <div className="main-container">
        {/* Formulário */}
        <div className="form-section">
          <h2 className="form-title">
            Personalize seu Cartão
          </h2>
          <form className="form-content">
            <div className="form-field">
              <label htmlFor="name">Nome</label>
              <input
                type="text"
                id="name"
                name="name"
                value={profile.name}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            <div className="form-field">
              <label htmlFor="title">Cargo</label>
              <input
                type="text"
                id="title"
                name="title"
                value={profile.title}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            <div className="form-field">
              <label htmlFor="bio">Biografia</label>
              <textarea
                id="bio"
                name="bio"
                value={profile.bio}
                onChange={handleInputChange}
                rows="3"
                className="form-textarea"
              ></textarea>
            </div>
            <div className="form-field">
              <label htmlFor="imageUrl">Foto de Perfil</label>
              <input
                type="file"
                id="imageUrl"
                name="imageUrl"
                accept="image/*"
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            <div className="form-field">
              <label htmlFor="bannerUrl">Banner de Fundo</label>
              <input 
                type="file"
                id="bannerUrl"
                name="bannerUrl"
                accept="image/*"
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
          </form>
        </div>

        {/* Cartão de Perfil */}
        <div className="card-section">
          <div className="profile-card" ref={cardRef}>
            <div className="profile-banner" style={{ backgroundImage: `url(${profile.bannerUrl})` }}></div>
            <div className="profile-image-wrapper">
              <div className="profile-image-container">
                <img src={profile.imageUrl} alt="Profile" className="profile-image" />
              </div>
            </div>
            <h1 className="profile-name">
              {profile.name}
            </h1>
            <h2 className="profile-title">
              {profile.title}
            </h2>
            <p className="profile-bio">
              {profile.bio}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
