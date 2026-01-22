import React, { useState } from 'react';

const ForgotPasswordPage = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleForgotPassword = async () => {
    setError('');
    setSuccess('');

    if (!email) {
      setError('Veuillez entrer votre email.');
      return;
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/reset-password/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Erreur lors de l\'envoi de l\'email.');
        return;
      }

      setSuccess('Email envoyé ! Vérifiez votre boîte de réception.');
    } catch (err) {
      console.error(err);
      setError('Impossible d\'envoyer l\'email. Vérifiez votre connexion.');
    }
  };

  return (
    <div className="h-screen w-screen bg-[url('/images/bg-login.jpeg')] bg-cover bg-center bg-no-repeat flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <h1 className="text-5xl font-bold text-red-500 text-center mb-10">Red Product</h1>
        <div className="bg-white rounded-lg p-6 shadow-2xl">
          <h2 className="text-gray-700 text-lg mb-4 text-center font-semibold">Mot de passe oublié?</h2>
          <p className="text-gray-600 text-sm mb-4 text-center">
            Entrez votre email ci-dessous et nous vous enverrons un lien pour réinitialiser votre mot de passe.
          </p>

          {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}
          {success && <p className="text-green-500 text-sm mb-3 text-center">{success}</p>}

          <div className="space-y-3">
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
            <button
              onClick={handleForgotPassword}
              className="w-full text-white py-2.5 rounded-lg font-semibold transition hover:opacity-90"
              style={{ outline: 'none', boxShadow: 'none', border: 'none', background: '#4B5563' }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#374151'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#4B5563'}
            >
              Envoyer
            </button>
          </div>
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={() => onNavigate('LoginPage')}
            className="text-yellow-300 hover:text-yellow-300 text-sm font-semibold"
            style={{ outline: 'none', boxShadow: 'none', border: 'none', background: 'none' }}
          >
            Revenir à la connexion
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
