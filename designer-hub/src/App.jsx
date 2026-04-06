import { useState } from 'react'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [designers, setDesigners] = useState([
    {
      id: 1,
      name: 'Ana Silva',
      specialty: 'UI/UX Design',
      stars: 5.5,
      description: 'Especialista em design de interfaces e experiência do usuário com mais de 8 anos de experiência.',
      portfolio: 'https://example.com/ana',
      hourlyRate: 150
    },
    {
      id: 2,
      name: 'Carlos Santos',
      specialty: 'Graphic Design',
      stars: 4.0,
      description: 'Designer gráfico focado em branding e identidade visual para startups.',
      portfolio: 'https://example.com/carlos',
      hourlyRate: 100
    },
    {
      id: 3,
      name: 'Maria Oliveira',
      specialty: 'Motion Design',
      stars: 6.0,
      description: 'Criadora de animações e motion graphics premiadas para grandes marcas.',
      portfolio: 'https://example.com/maria',
      hourlyRate: 200
    },
    {
      id: 4,
      name: 'João Pereira',
      specialty: 'Web Design',
      stars: 3.5,
      description: 'Desenvolvedor e designer web com foco em sites responsivos e modernos.',
      portfolio: 'https://example.com/joao',
      hourlyRate: 80
    },
    {
      id: 5,
      name: 'Fernanda Costa',
      specialty: 'Product Design',
      stars: 5.0,
      description: 'Designer de produtos digitais com experiência em apps mobile e SaaS.',
      portfolio: 'https://example.com/fernanda',
      hourlyRate: 180
    }
  ])

  const renderStars = (stars) => {
    const fullStars = Math.floor(stars)
    const hasHalfStar = stars % 1 >= 0.5
    const starsArray = []

    for (let i = 0; i < fullStars; i++) {
      starsArray.push(<span key={i} className="star">★</span>)
    }
    
    if (hasHalfStar) {
      starsArray.push(<span key="half" className="star half">☆</span>)
    }

    return starsArray
  }

  const HomePage = () => (
    <div className="home-page">
      <header className="hero">
        <div className="hero-content">
          <h1>Designer Hub</h1>
          <p className="tagline">Conectando os melhores designers a clientes que valorizam qualidade</p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => setCurrentPage('register')}>
              Sou Designer - Cadastrar
            </button>
            <button className="btn btn-secondary" onClick={() => setCurrentPage('browse')}>
              Encontrar Designer
            </button>
          </div>
        </div>
      </header>

      <section className="features">
        <h2>Por que escolher o Designer Hub?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Sistema de Níveis</h3>
            <p>Designers classificados de 0.5 a 6 estrelas para você encontrar o profissional ideal</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Busca Especializada</h3>
            <p>Filtre por especialidade, nível e preço para encontrar exatamente o que precisa</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✅</div>
            <h3>Profissionais Verificados</h3>
            <p>Todos os designers passam por um processo de verificação de portfólio</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>Comunicação Direta</h3>
            <p>Converse diretamente com os designers sem intermediários</p>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="stat-item">
          <h3>500+</h3>
          <p>Designers Cadastrados</p>
        </div>
        <div className="stat-item">
          <h3>1000+</h3>
          <p>Projetos Realizados</p>
        </div>
        <div className="stat-item">
          <h3>98%</h3>
          <p>Clientes Satisfeitos</p>
        </div>
      </section>
    </div>
  )

  const BrowsePage = () => {
    const [filterStars, setFilterStars] = useState('all')
    const [filterSpecialty, setFilterSpecialty] = useState('all')
    const [searchTerm, setSearchTerm] = useState('')

    const specialties = [...new Set(designers.map(d => d.specialty))]

    const filteredDesigners = designers.filter(designer => {
      const matchesStars = filterStars === 'all' || 
        (filterStars === '5-6' && designer.stars >= 5) ||
        (filterStars === '3-5' && designer.stars >= 3 && designer.stars < 5) ||
        (filterStars === '0-3' && designer.stars < 3)
      
      const matchesSpecialty = filterSpecialty === 'all' || designer.specialty === filterSpecialty
      
      const matchesSearch = designer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        designer.description.toLowerCase().includes(searchTerm.toLowerCase())

      return matchesStars && matchesSpecialty && matchesSearch
    })

    return (
      <div className="browse-page">
        <header className="page-header">
          <button className="btn-back" onClick={() => setCurrentPage('home')}>← Voltar</button>
          <h1>Encontrar Designers</h1>
        </header>

        <div className="filters">
          <input
            type="text"
            placeholder="Buscar por nome ou descrição..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          
          <select value={filterStars} onChange={(e) => setFilterStars(e.target.value)} className="filter-select">
            <option value="all">Todos os Níveis</option>
            <option value="5-6">5-6 Estrelas (Expert)</option>
            <option value="3-5">3-5 Estrelas (Intermediário)</option>
            <option value="0-3">0.5-3 Estrelas (Iniciante)</option>
          </select>

          <select value={filterSpecialty} onChange={(e) => setFilterSpecialty(e.target.value)} className="filter-select">
            <option value="all">Todas Especialidades</option>
            {specialties.map(spec => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>
        </div>

        <div className="designers-grid">
          {filteredDesigners.map(designer => (
            <div key={designer.id} className="designer-card">
              <div className="designer-avatar">
                {designer.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3>{designer.name}</h3>
              <p className="designer-specialty">{designer.specialty}</p>
              <div className="designer-stars">
                {renderStars(designer.stars)}
                <span className="stars-label">{designer.stars} ★</span>
              </div>
              <p className="designer-description">{designer.description}</p>
              <div className="designer-rate">
                <strong>R$ {designer.hourlyRate}/hora</strong>
              </div>
              <button className="btn btn-contact">Entrar em Contato</button>
            </div>
          ))}
        </div>

        {filteredDesigners.length === 0 && (
          <div className="no-results">
            <p>Nenhum designer encontrado com esses filtros.</p>
          </div>
        )}
      </div>
    )
  }

  const RegisterPage = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      specialty: '',
      stars: '3.0',
      description: '',
      portfolio: '',
      hourlyRate: ''
    })

    const handleSubmit = (e) => {
      e.preventDefault()
      const newDesigner = {
        id: Date.now(),
        ...formData,
        stars: parseFloat(formData.stars),
        hourlyRate: parseInt(formData.hourlyRate)
      }
      setDesigners([...designers, newDesigner])
      alert('Cadastro realizado com sucesso! Bem-vindo ao Designer Hub!')
      setCurrentPage('browse')
    }

    return (
      <div className="register-page">
        <header className="page-header">
          <button className="btn-back" onClick={() => setCurrentPage('home')}>← Voltar</button>
          <h1>Cadastro de Designer</h1>
        </header>

        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label>Nome Completo</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Seu nome completo"
            />
          </div>

          <div className="form-group">
            <label>E-mail</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="seu@email.com"
            />
          </div>

          <div className="form-group">
            <label>Especialidade</label>
            <select
              required
              value={formData.specialty}
              onChange={(e) => setFormData({...formData, specialty: e.target.value})}
            >
              <option value="">Selecione sua especialidade</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Graphic Design">Graphic Design</option>
              <option value="Web Design">Web Design</option>
              <option value="Motion Design">Motion Design</option>
              <option value="Product Design">Product Design</option>
              <option value="Brand Design">Brand Design</option>
              <option value="Illustration">Illustration</option>
              <option value="3D Design">3D Design</option>
            </select>
          </div>

          <div className="form-group">
            <label>Nível de Experiência (Estrelas)</label>
            <div className="stars-selector">
              {[0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0].map(star => (
                <button
                  key={star}
                  type="button"
                  className={`star-option ${formData.stars === star.toString() ? 'selected' : ''}`}
                  onClick={() => setFormData({...formData, stars: star.toString()})}
                >
                  {star}★
                </button>
              ))}
            </div>
            <p className="stars-help">
              0.5-2★: Iniciante | 2.5-4★: Intermediário | 4.5-6★: Expert
            </p>
          </div>

          <div className="form-group">
            <label>Descrição Profissional</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Conte sobre sua experiência, habilidades e tipo de projeto que busca..."
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>Link do Portfólio</label>
            <input
              type="url"
              required
              value={formData.portfolio}
              onChange={(e) => setFormData({...formData, portfolio: e.target.value})}
              placeholder="https://seuportfolio.com"
            />
          </div>

          <div className="form-group">
            <label>Valor Hora (R$)</label>
            <input
              type="number"
              required
              value={formData.hourlyRate}
              onChange={(e) => setFormData({...formData, hourlyRate: e.target.value})}
              placeholder="Ex: 100"
              min="1"
            />
          </div>

          <button type="submit" className="btn btn-submit">
            Finalizar Cadastro
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="app">
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'browse' && <BrowsePage />}
      {currentPage === 'register' && <RegisterPage />}
    </div>
  )
}

export default App
