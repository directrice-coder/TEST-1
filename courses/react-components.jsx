---
title: Composants React - Guide complet
description: Apprenez à créer des composants React réutilisables et maintenables
category: React
level: Intermédiaire
duration: 3 heures
---

import { useState, useEffect } from 'react';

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
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <p>Vous avez cliqué {count} fois</p>
      <button className="mr-2 mt-2 px-3 py-1 rounded bg-gray-200 hover:bg-gray-300" onClick={() => setCount(count + 1)}>
        Incrémenter
      </button>
      <button className="mr-2 mt-2 px-3 py-1 rounded bg-gray-200 hover:bg-gray-300" onClick={() => setCount(count - 1)}>
        Décrémenter
      </button>
      <button className="mr-2 mt-2 px-3 py-1 rounded bg-gray-200 hover:bg-gray-300" onClick={() => setCount(0)}>
        Réinitialiser
      </button>
    </div>
  );
}

// Exemple 3 : Composant avec effet (useEffect)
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

      <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">Envoyer</button>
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

function Exemple({ titre, children }) {
  return (
    <section className="rounded-lg border border-gray-200 p-6 space-y-3 [&_h2]:font-semibold [&_input]:border [&_input]:rounded [&_input]:w-full [&_input]:p-2 [&_textarea]:border [&_textarea]:rounded [&_textarea]:w-full [&_textarea]:p-2">
      <h3 className="text-sm font-semibold text-blue-700">{titre}</h3>
      {children}
    </section>
  );
}

// Assemblage de tous les composants
function App() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Mes composants React</h1>

      <Exemple titre="1. Composant simple"><Welcome name="Alex" /></Exemple>
      <Exemple titre="2. État avec useState"><Counter /></Exemple>
      <Exemple titre="3. Effet avec useEffect"><Timer /></Exemple>
      <Exemple titre="4. Liste avec map()"><TodoList /></Exemple>
      <Exemple titre="5. Formulaire contrôlé"><ContactForm /></Exemple>
      <Exemple titre="6. Composant réutilisable">
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" onClick={() => alert('Primaire !')}>Bouton Primaire</Button>
          <Button variant="danger" onClick={() => alert('Danger !')}>Bouton Danger</Button>
          <Button variant="success" disabled>Bouton Désactivé</Button>
        </div>
      </Exemple>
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
