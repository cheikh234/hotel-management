import React, { useState } from 'react';

const RegisterPage = ({ onNavigate }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRegister = async () => {
    setError('');
    setSuccess('');

    if (password !== password2) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/register/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          email,
          password,
          password2,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Afficher le premier message d'erreur
        setError(data.error || data.password?.[0] || 'Erreur lors de l\'inscription');
        return;
      }

      // Sauvegarder les tokens
      localStorage.setItem('accessToken', data.tokens.access);
      localStorage.setItem('refreshToken', data.tokens.refresh);
      localStorage.setItem('username', data.username);
      localStorage.setItem('email', data.email);

      setSuccess('Inscription réussie ! Redirection vers le tableau de bord...');
      
      // Redirection après 1 seconde
      setTimeout(() => {
        onNavigate('dashboard');
      }, 1000);

    } catch (err) {
      console.error(err);
      setError('Impossible de s\'inscrire. Vérifiez votre connexion.');
    }
  };

  return (
    <div className="h-screen w-screen bg-[url('/images/bg-login.jpeg')] bg-cover bg-center bg-no-repeat flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <h1 className="text-5xl font-bold text-red-500 text-center mb-10">Red Product</h1>
        <div className="bg-white rounded-lg p-6 shadow-2xl">
          <h2 className="text-gray-700 text-lg mb-4 text-center font-semibold">Inscrivez-vous en tant qu'admin</h2>

          {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}
          {success && <p className="text-green-500 text-sm mb-3 text-center">{success}</p>}

          <div className="space-y-3">
            <div>
              <input
                type="text"
                placeholder="Nom"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-gray-100 text-gray-700 placeholder-gray-400 border border-gray-300 focus:border-red-500"
                style={{ outline: 'none', boxShadow: 'none' }}
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-gray-100 text-gray-700 placeholder-gray-400 border border-gray-300 focus:border-red-500"
                style={{ outline: 'none', boxShadow: 'none' }}
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-gray-100 text-gray-700 placeholder-gray-400 border border-gray-300 focus:border-red-500"
                style={{ outline: 'none', boxShadow: 'none' }}
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Confirmer le mot de passe"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-gray-100 text-gray-700 placeholder-gray-400 border border-gray-300 focus:border-red-500"
                style={{ outline: 'none', boxShadow: 'none' }}
              />
            </div>
            <div className="flex items-center">
              <input 
                type="checkbox" 
                id="terms" 
                className="mr-2" 
                style={{ outline: 'none', boxShadow: 'none' }}
              />
              <label htmlFor="terms" className="text-gray-600 text-sm">Accepter les termes de la politique</label>
            </div>
            <button
              onClick={handleRegister}
              className="w-full text-white py-2.5 rounded-lg font-semibold transition hover:opacity-90"
              style={{ outline: 'none', boxShadow: 'none', border: 'none', background: '#4B5563' }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#374151'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#4B5563'}
            >
              S'inscrire
            </button>
          </div>
        </div>

        <div className="mt-4 text-center text-white text-sm">
          Vous avez déjà un compte?{' '}
          <button
            onClick={() => onNavigate('LoginPage')}
            className="text-yellow-300 hover:text-yellow-300 font-semibold"
            style={{ outline: 'none', boxShadow: 'none', border: 'none', background: 'none' }}
          >
            Se connecter
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
