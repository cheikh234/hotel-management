import React, { useState } from 'react';

const LoginPage = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Veuillez remplir tous les champs');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/login/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,  // Maintenant on envoie directement l'email
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Erreur lors de la connexion');
        setLoading(false);
        return;
      }

      // Sauvegarder les tokens dans localStorage
      localStorage.setItem('accessToken', data.tokens.access);
      localStorage.setItem('refreshToken', data.tokens.refresh);
      localStorage.setItem('username', data.username);
      localStorage.setItem('email', data.email);

      // Redirection vers le dashboard
      onNavigate('dashboard');
    } catch (err) {
      console.error(err);
      setError('Impossible de se connecter. Vérifiez votre connexion.');
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="h-screen w-screen bg-[url('/images/bg-login.jpeg')] bg-cover bg-center bg-no-repeat flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <h1 className="text-xl font-bold text-white text-center mb-10">Red Product</h1>
        <div className="bg-white rounded-lg p-6 shadow-2xl">
          <h2 className="text-gray-700 text-lg mb-4 text-center font-semibold">Connectez-vous en tant qu'admin</h2>
         
          {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}

          <div className="space-y-3">
            <div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={loading}
                className="w-full px-4 py-2.5 rounded-lg bg-gray-100 text-gray-700 placeholder-gray-400 border border-gray-300 focus:border-red-500 disabled:opacity-50"
                style={{ outline: 'none', boxShadow: 'none' }}
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={loading}
                className="w-full px-4 py-2.5 rounded-lg bg-gray-100 text-gray-700 placeholder-gray-400 border border-gray-300 focus:border-red-500 disabled:opacity-50"
                style={{ outline: 'none', boxShadow: 'none' }}
              />
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember"
                className="mr-2"
                style={{ outline: 'none', boxShadow: 'none' }}
              />
              <label htmlFor="remember" className="text-gray-600 text-sm">Garder moi connecté</label>
            </div>
            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full text-white py-2.5 rounded-lg font-semibold transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                outline: 'none',
                boxShadow: 'none',
                border: 'none',
                background: '#4B5563',
                backgroundColor: '#4B5563'
              }}
              onMouseEnter={(e) => !loading && (e.target.style.backgroundColor = '#374151')}
              onMouseLeave={(e) => !loading && (e.target.style.backgroundColor = '#4B5563')}
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </div>
        </div>

        {/* Liens en dehors du formulaire */}
        <div className="mt-4 text-center">
          <button
            onClick={() => onNavigate('forgot-password')}
            className="text-yellow-300 hover:text-yellow-300 text-sm"
            style={{ outline: 'none', boxShadow: 'none', border: 'none', background: 'none' }}
          >
            Mot de passe oublié?
          </button>
        </div>
        <div className="mt-2 text-center text-white text-sm">
          Vous n'avez pas de compte?{' '}
          <button
            onClick={() => onNavigate('register')}
            className="text-yellow-300 hover:text-yellow-300 font-semibold"
            style={{ outline: 'none', boxShadow: 'none', border: 'none', background: 'none' }}
          >
            S'inscrire
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;