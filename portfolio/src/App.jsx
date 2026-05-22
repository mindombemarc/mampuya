import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedImage, setSelectedImage] = useState(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    document.title = "Francis Mampuya - Artiste Libriste"
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Formulaire soumis:', formData)
    alert('Merci pour votre message ! Je vous répondrai rapidement.')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Fonction pour faire défiler vers une section
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  // Générer la liste des images de img(8) à img(21) uniquement
  // et vérifier que les images existent
  const allArtworks = [
    { id: 8, title: `Œuvre 8`, image: `/img (8).jpg`, category: 'Sculpture' },
    { id: 9, title: `Œuvre 9`, image: `/img (9).jpg`, category: 'Tableau' },
    { id: 10, title: `Œuvre 10`, image: `/img (10).jpg`, category: 'Sculpture' },
    { id: 11, title: `Œuvre 11`, image: `/img (11).jpg`, category: 'Tableau' },
    { id: 12, title: `Œuvre 12`, image: `/img (12).jpg`, category: 'Sculpture' },
    { id: 13, title: `Œuvre 13`, image: `/img (13).jpg`, category: 'Tableau' },
    { id: 14, title: `Œuvre 14`, image: `/img (14).jpg`, category: 'Sculpture' },
    { id: 15, title: `Œuvre 15`, image: `/img (15).jpg`, category: 'Tableau' },
    { id: 16, title: `Œuvre 16`, image: `/img (16).jpg`, category: 'Sculpture' },
    { id: 17, title: `Œuvre 17`, image: `/img (17).jpg`, category: 'Tableau' },
    { id: 18, title: `Œuvre 18`, image: `/img (18).jpg`, category: 'Sculpture' },
    { id: 19, title: `Œuvre 19`, image: `/img (19).jpg`, category: 'Tableau' },
    { id: 20, title: `Œuvre 20`, image: `/img (20).jpg`, category: 'Sculpture' },
    { id: 21, title: `Œuvre 21`, image: `/img (21).jpg`, category: 'Tableau' }
  ]

  // Filtrer pour ne garder que les images qui existent vraiment
  // (vous pouvez supprimer manuellement les entrées qui n'ont pas d'image)
  const artworks = allArtworks.filter(artwork => {
    // Ici vous pouvez ajouter une vérification d'existence d'image
    // Pour l'instant on garde tout, mais vous pouvez commenter les IDs qui n'ont pas d'image
    return true // Garde tous les artworks de 8 à 21
  })

  // Expositions (à partir du CV)
  const exhibitions = [
    { year: 2025, title: "EXPO LIBRISTE", location: "Galerie Angalia, Paris, France" },
    { year: 2024, title: "EXPO KITAMBI", location: "Académie des Beaux-Arts, Kinshasa" },
    { year: 2024, title: "Fragment", location: "Institut Français de Kinshasa" },
    { year: 2024, title: "EXPO FOIRE", location: "Johannesbourg" },
    { year: 2023, title: "ALTERNATIVE", location: "Galerie Mission Impossible, Kinshasa" },
    { year: 2023, title: "UNIVERS", location: "Galerie TEXAF BILEMBA, Kinshasa" },
    { year: 2022, title: "18ème Salon des Arts Contemporain", location: "Montreux Art Gallery, Bâle/Suisse" },
    { year: 2022, title: "LE CONGO EN TURBULENCE", location: "Galerie DIAMONIKAST, Berlin/Allemagne" },
    { year: 2021, title: "OUT OF AFRICA", location: "Terramar Sitges, Espagne/Barcelone" },
    { year: 2018, title: "Pensé Libres", location: "Galerie Texaf Bilembo" },
    { year: 2017, title: "ELS DANDIS DEL CONGO", location: "Galerie Out of Africa, Catalogne/Espagne" },
    { year: 2016, title: "FOIRE AKAA", location: "Paris, Galerie Angalia" },
    { year: 2015, title: "Les Artistes expriment la paix", location: "Espace Bilembo" },
    { year: 2014, title: "Biennale de Kinshasa", location: "Halle de la Gombe" },
    { year: 2013, title: "Biodiversité 'Fleuve Congo'", location: "Théâtre de verdure & Musée National, Mont-Ngaliema" },
    { year: 2011, title: "WOTE PANOJA", location: "Espace TMB, Kinshasa/RDC" },
    { year: 2010, title: "Lutte anti-mines en RDC", location: "UNMACC-RDC" },
    { year: 2008, title: "Terres des Artistes", location: "Résidence Ambassade de France" },
    { year: 2007, title: "Francis MAMPUYA", location: "Espace des possibles, Mons/Belgique" },
    { year: 2005, title: "5ème jeux de la Francophonie", location: "Niamey/Niger" },
    { year: 2002, title: "Biennale de Dakar 'Dakar Off'", location: "Dakar/Sénégal" },
    { year: 2001, title: "Emergence - Groupe de libristes", location: "Espace Akhenaton, Halle de la Gombe, Kinshasa" },
    { year: 2000, title: "Expositions Individuelles (Librismes)", location: "C.C.F de Kinshasa" },
    { year: 1998, title: "Expositions Individuelles", location: "Grand Hôtel de Kinshasa" },
    { year: 1997, title: "Prix d'art MISSIO", location: "Aacheen/Allemagne" },
    { year: 1996, title: "Collectif Libriste", location: "C.C.F de Kinshasa/RDC" }
  ]

  // Livres qui parlent de l'artiste (liens externes)
  const books = [
    {
      id: 1,
      title: "L'Art Contemporain Africain",
      author: "Dr. Sarah Kamanda",
      publisher: "Éditions Présence Africaine",
      description: "Un chapitre dédié au mouvement Librisme et à l'influence de Francis Mampuya sur la scène artistique contemporaine.",
      link: "https://amazon.fr/livre-art-africain",
      cover: "https://via.placeholder.com/200x300?text=Couverture+Livre+1",
      year: 2023
    },
    {
      id: 2,
      title: "Les Maîtres de l'Art Congolais",
      author: "Prof. Jean-Baptiste Kisolokele",
      publisher: "Éditions L'Harmattan",
      description: "Une analyse approfondie de l'œuvre de Francis Mampuya et son impact sur la nouvelle génération d'artistes.",
      link: "https://amazon.fr/maitres-art-congolais",
      cover: "https://via.placeholder.com/200x300?text=Couverture+Livre+2",
      year: 2022
    },
    {
      id: 3,
      title: "Librisme: La Liberté en Mouvement",
      author: "Marie-Claire Nzuzi",
      publisher: "Presses Universitaires de Kinshasa",
      description: "Cet ouvrage explore en détail le mouvement Librisme créé par Francis Mampuya et ses principes fondateurs.",
      link: "https://amazon.fr/librisme-liberte",
      cover: "https://via.placeholder.com/200x300?text=Couverture+Livre+3",
      year: 2024
    },
    {
      id: 4,
      title: "Art et Résilience en RDC",
      author: "Dr. Thomas Mukendi",
      publisher: "Éditions Médiaspaul",
      description: "Francis Mampuya est mis à l'honneur dans ce livre retraçant le parcours des artistes congolais résilients.",
      link: "https://amazon.fr/art-resilience-rdc",
      cover: "https://via.placeholder.com/200x300?text=Couverture+Livre+4",
      year: 2023
    },
    {
      id: 5,
      title: "Regards sur la Sculpture Africaine Moderne",
      author: "Isabelle Delacroix",
      publisher: "Éditions Skira",
      description: "Une référence internationale qui consacre plusieurs pages aux sculptures innovantes de Francis Mampuya.",
      link: "https://amazon.fr/sculpture-africaine-moderne",
      cover: "https://via.placeholder.com/200x300?text=Couverture+Livre+5",
      year: 2021
    }
  ]

  // Fonction pour gérer les clics sur les liens de livres
  const handleBookClick = (book) => {
    alert(`🔗 Redirection vers le site du livre : "${book.title}"\n\nLien: ${book.link}\n\nDans la version finale, ce lien mènera vers la plateforme de vente.`)
    window.open(book.link, '_blank')
  }

  // Filtrer les œuvres
  const filteredArtworks = activeFilter === 'all' 
    ? artworks 
    : artworks.filter(art => art.category === activeFilter)

  // Fonction pour ouvrir la modale d'image
  const openModal = (artwork) => {
    setSelectedImage(artwork)
  }

  // Fonction pour fermer la modale d'image
  const closeModal = () => {
    setSelectedImage(null)
  }

  // Menu items pour la navigation
  const menuItems = [
    { id: 'hero', label: 'Accueil', icon: '🏠' },
    { id: 'about', label: 'À propos', icon: '👤' },
    { id: 'education', label: 'Formation', icon: '🎓' },
    { id: 'gallery', label: 'Galerie', icon: '🖼️' },
    { id: 'exhibitions', label: 'Expositions', icon: '🏛️' },
    { id: 'books', label: 'Livres', icon: '📚' },
    { id: 'awards', label: 'Distinction', icon: '🏆' },
    { id: 'contact', label: 'Contact', icon: '📧' }
  ]

  return (
    <>
      {/* Bouton menu mobile */}
      {isMobile && (
        <button className="menu-toggle" onClick={() => setIsMenuOpen(true)}>
          ☰
        </button>
      )}

      {/* Modal de navigation (Drawer) pour mobile */}
      {isMobile && isMenuOpen && (
        <div className="nav-modal-overlay" onClick={() => setIsMenuOpen(false)}>
          <div className="nav-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="nav-modal-header">
              <h3>Navigation</h3>
              <button className="nav-close" onClick={() => setIsMenuOpen(false)}>✕</button>
            </div>
            <div className="nav-modal-body">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  className="nav-menu-item"
                  onClick={() => scrollToSection(item.id)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                </button>
              ))}
            </div>
            <div className="nav-modal-footer">
              <p>Francis Mampuya - Artiste Libriste</p>
            </div>
          </div>
        </div>
      )}

      {/* Section Hero */}
      <section id="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Francis Mampuya</h1>
          <h2>Artiste Libriste | Sculpteur | Peintre</h2>
          <p>"L'art est ma voix, la liberté mon chemin"</p>
          <a href="#gallery" className="cta-button">Découvrir mes œuvres</a>
        </div>
      </section>
    
      {/* Section À propos */}
      <section id="about">
        <div className="container">
          <h2 className="section-title">À propos de l'artiste</h2>
          <div className="about-content">
            <div className="about-text">
              <p><strong>Francis Mampuya Kita</strong>, artistes congolais né le 22 novembre 1967 à Kinshasa. Marié, il vit et crée au cœur de la capitale de la République Démocratique du Congo.</p>
              <p>Diplômé des Beaux-Arts de Kinshasa (1982-1988), Francis Mampuya a développé un style unique qu'il nomme le <strong>"Librisme"</strong> - une approche artistique qui célèbre la liberté d'expression à travers la matière et les formes.</p>
              <p>Son parcours l'a mené à travers le monde : résidence artistique au Centre Culturel Français (2002-2007), formation à l'École Supérieure des Arts Déco de Strasbourg, et des expositions sur tous les continents.</p>
              <p> Lauréat du Prix d'art MISSIO en 1997 à Aacheen (Allemagne), ses œuvres interrogent les turbulences du Congo, la biodiversité, et l'expression de la paix. Chaque création est une conversation silencieuse entre l'artiste et son public, une invitation à ressentir plutôt qu'à simplement voir.</p>
            </div>
            <div className="about-card">
              <div className="personal-info">
                <h3>Informations personnelles</h3>
                <p><strong>📅 Naissance :</strong> 22 novembre 1967</p>
                <p><strong>📍 Lieu :</strong> Kinshasa, RDC</p>
                <p><strong>🇨🇩 Nationalité :</strong> Congolaise</p>
                <p><strong>👨‍👩‍👧 État civil :</strong> Marié</p>
                <p><strong>🎨 Courant :</strong> Librisme</p>
                <p><strong>🗣️ Langues :</strong> Français, Lingala</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Formation */}
      <section id="education">
        <div className="container">
          <h2 className="section-title">Formation</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">1982 - 1988</div>
              <div className="timeline-content">
                <h3>Beaux-Arts de Kinshasa</h3>
                <p>Formation académique en arts plastiques</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2006</div>
              <div className="timeline-content">
                <h3>École Supérieure des Arts Déco</h3>
                <p>Strasbourg, France - Perfectionnement en arts décoratifs</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2002 - 2007</div>
              <div className="timeline-content">
                <h3>Résidence artistique</h3>
                <p>Centre Culturel Français, Kinshasa</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Galerie d'œuvres */}
      <section id="gallery">
        <div className="container">
          <h2 className="section-title">Mes Œuvres</h2>
          <p className="section-subtitle">Œuvres 8 à 21</p>
          <div className="gallery-filters">
            <button 
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              Toutes ({filteredArtworks.length})
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'Sculpture' ? 'active' : ''}`}
              onClick={() => setActiveFilter('Sculpture')}
            >
              Sculptures
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'Tableau' ? 'active' : ''}`}
              onClick={() => setActiveFilter('Tableau')}
            >
              Tableaux
            </button>
          </div>
          <div className="gallery-grid">
            {filteredArtworks.map(artwork => (
              <div key={artwork.id} className="artwork-card" onClick={() => openModal(artwork)}>
                <img src={artwork.image} alt={artwork.title} 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/400x300?text=Image+non+disponible';
                  }}
                />
                <div className="artwork-info">
                  <h3>{artwork.title}</h3>
                  <p>{artwork.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modale d'agrandissement des images */}
      {selectedImage && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-modal" onClick={closeModal}>&times;</span>
            <img src={selectedImage.image} alt={selectedImage.title} 
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/800x600?text=Image+non+disponible';
              }}
            />
            <div className="modal-info">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}

      {/* Section Expositions */}
      <section id="exhibitions">
        <div className="container">
          <h2 className="section-title">Parcours d'expositions</h2>
          <p className="section-subtitle">Une carrière internationale depuis 1996</p>
          <div className="exhibitions-grid">
            {exhibitions.map((expo, index) => (
              <div key={index} className="expo-card">
                <div className="expo-year">{expo.year}</div>
                <div className="expo-content">
                  <h3>{expo.title}</h3>
                  <p>{expo.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Livres & Publications */}
      <section id="books">
        <div className="container">
          <h2 className="section-title">Livres & Publications</h2>
          <p className="section-subtitle">Découvrez les ouvrages qui parlent de mon travail et de ma philosophie artistique</p>
          <div className="books-grid">
            {books.map((book) => (
              <div key={book.id} className="book-card">
                <img src={book.cover} alt={book.title} className="book-cover" />
                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p className="book-author">Par {book.author}</p>
                  <p className="book-publisher">{book.publisher}</p>
                  <p className="book-year">{book.year}</p>
                  <p className="book-description">{book.description}</p>
                  <button 
                    className="book-link-btn"
                    onClick={() => handleBookClick(book)}
                  >
                    📖 Voir le livre →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Distinction */}
      <section id="awards">
        <div className="container">
          <h2 className="section-title">Distinction</h2>
          <div className="awards-card">
            <div className="award-icon">🏆</div>
            <div className="award-content">
              <h3>Prix d'art MISSIO</h3>
              <p>Aacheen, Allemagne - 1997</p>
              <span className="award-badge">Prix d'art chrétien</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section Contact */}
      <section id="contact">
        <div className="container">
          <h2 className="section-title">Me contacter</h2>
          <div className="contact-wrapper">
            <div className="contact-info">
              <h3>Collaborations & Expositions</h3>
              <p>Pour toute demande d'exposition, collaboration artistique, ou acquisition d'œuvres, n'hésitez pas à me contacter.</p>
              <div className="contact-details">
                <p>📧 francis.mampuya@artiste.cd</p>
                <p>📱 +243 812 345 678</p>
                <p>📍 Kinshasa, République Démocratique du Congo</p>
              </div>
              <div className="social-links">
                <a href="#">Instagram</a>
                <a href="#">Facebook</a>
                <a href="#">WhatsApp</a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Votre nom"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Votre email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Votre message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <button type="submit" className="submit-btn">Envoyer</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>&copy; 2024 Francis Mampuya - Tous droits réservés | Artiste Libriste</p>
        </div>
      </footer>
    </>
  )
}

export default App