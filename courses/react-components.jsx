---
title: Composants React - Guide complet
description: Apprenez à créer des composants React réutilisables et maintenables
category: React
level: Intermédiaire
duration: 3 heures
---

// Exemple 1 : Composant fonctionnel simple
function Welcome({ name }) {
  return (
    <div className="welcome-container">
      <h1>Bienvenue, {name} !</h1>
      <p>C'est votre première leçon sur les composants React.</p>
    </div>
  );
}

// Exemple 2 : Composant avec état (useState)
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <p>Vous avez cliqué {count} fois</p>
      <button onClick={() => setCount(count + 1)}>
        Incrémenter
      </button>
      <button onClick={() => setCount(count - 1)}>
        Décrémenter
      </button>
      <button onClick={() => setCount(0)}>
        Réinitialiser
      </button>
    </div>
  );
}

// Exemple 3 : Composant avec effet (useEffect)
import { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // Nettoyage : arrêter le timer quand le composant est démonté
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="timer">
      <h2>Timer</h2>
      <p>Temps écoulé : {seconds} secondes</p>
    </div>
  );
}

// Exemple 4 : Liste avec map()
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Apprendre React', completed: false },
    { id: 2, text: 'Créer un projet', completed: false },
    { id: 3, text: 'Déployer l\'application', completed: false }
  ]);

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div className="todo-list">
      <h2>Ma liste de tâches</h2>
      <ul>
        {todos.map(todo => (
          <li
            key={todo.id}
            onClick={() => toggleTodo(todo.id)}
            style={{
              textDecoration: todo.completed ? 'line-through' : 'none',
              cursor: 'pointer'
            }}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Exemple 5 : Formulaire contrôlé
function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Données du formulaire :', formData);
    alert(`Merci ${formData.name} ! Votre message a été envoyé.`);
    // Réinitialiser le formulaire
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <h2>Contactez-nous</h2>

      <div className="form-group">
        <label htmlFor="name">Nom :</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email :</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="message">Message :</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="4"
          required
        />
      </div>

      <button type="submit">Envoyer</button>
    </form>
  );
}

// Exemple 6 : Composant réutilisable - Button
function Button({ children, variant = 'primary', onClick, disabled = false }) {
  const baseStyles = 'px-4 py-2 rounded font-semibold transition-colors';

  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    success: 'bg-green-600 text-white hover:bg-green-700'
  };

  const className = `${baseStyles} ${variants[variant]} ${
    disabled ? 'opacity-50 cursor-not-allowed' : ''
  }`;

  return (
    <button
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

// Utilisation du composant Button
function App() {
  return (
    <div className="app">
      <h1>Mes Composants React</h1>

      <Button variant="primary" onClick={() => alert('Primaire !')}>
        Bouton Primaire
      </Button>

      <Button variant="danger" onClick={() => alert('Danger !')}>
        Bouton Danger
      </Button>

      <Button variant="success" disabled>
        Bouton Désactivé
      </Button>
    </div>
  );
}

// Points clés à retenir :
// 1. Les composants fonctionnels sont la norme en React moderne
// 2. useState pour gérer l'état local
// 3. useEffect pour les effets de bord
// 4. Props pour passer des données aux composants
// 5. map() pour rendre des listes
// 6. Formulaires contrôlés pour gérer les inputs
// 7. Composants réutilisables pour éviter la duplication de code

export default App;
