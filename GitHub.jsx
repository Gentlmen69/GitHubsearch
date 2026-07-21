import React, { useState } from 'react';
import fetchAxios from '../api/axios'; // api/axios.js faylidan import qilinmoqda
import { Search, MapPin, Link as LinkIcon, Users, Loader2 } from 'lucide-react';

function GitHub() {
  const [username, setUsername] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    
    setLoading(true);
    setError('');
    setUser(null);

    try {
      // Axios instansiyasidan foydalanamiz (baseURL avtomatik qo'shiladi)
      const response = await fetchAxios.get(`users/${username}`);
      setUser(response.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("Foydalanuvchi topilmadi! Iltimos, qayta tekshirib ko'ring.");
      } else {
        setError("Ma'lumot olishda xatolik yuz berdi.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg">
        
        {/* Sarlavha */}
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-400 tracking-wide flex items-center justify-center gap-2">
          GitHub User Finder
        </h1>

        {/* Qidiruv formasi */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="relative flex items-center">
            <Search className="absolute left-4 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="username kiriting..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full pl-12 pr-28 py-3.5 bg-slate-800 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-100 placeholder-slate-400 transition"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 rounded-lg text-white font-medium transition flex items-center gap-1"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Qidirish'}
            </button>
          </div>
        </form>

        {/* Yuklanish holati (Loading) */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12 bg-slate-800 border border-slate-700 rounded-2xl">
            <Loader2 className="w-10 h-10 animate-spin text-blue-500 mb-2" />
            <p className="text-slate-400 text-sm">Ma'lumotlar yuklanmoqda...</p>
          </div>
        )}

        {/* Xatolik yuz berganda */}
        {error && (
          <div className="p-4 bg-red-950/40 border border-red-800/60 text-red-200 rounded-xl text-center text-sm font-medium">
            {error}
          </div>
        )}

        {/* Natija oynasi (Karta ko'rinishi) */}
        {user && !loading && (
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-xl transition duration-300 hover:border-slate-600">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
              
              {/* Profil rasmi */}
              <img
                src={user.avatar_url}
                alt={user.name || user.login}
                className="w-24 h-24 rounded-full border-4 border-slate-700 object-cover"
              />

              {/* Foydalanuvchi haqida */}
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-2xl font-bold text-white">{user.name || 'Ism kiritilmagan'}</h2>
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:underline text-sm font-semibold"
                >
                  @{user.login}
                </a>
                
                <p className="mt-3 text-slate-300 text-sm leading-relaxed">
                  {user.bio || "Ushbu foydalanuvchi o'ziga bio yozmagan."}
                </p>
              </div>
            </div>

            {/* Statistika qismi */}
            <div className="grid grid-cols-3 gap-4 my-6 py-4 bg-slate-900/50 rounded-xl border border-slate-700/50 text-center">
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Repozitoriy</p>
                <p className="text-lg font-bold text-white mt-1">{user.public_repos}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Followers</p>
                <p className="text-lg font-bold text-white mt-1">{user.followers}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Following</p>
                <p className="text-lg font-bold text-white mt-1">{user.following}</p>
              </div>
            </div>

            {/* Qo'shimcha havolalar */}
            <div className="space-y-3 text-sm text-slate-300 mb-6">
              {user.location && (
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span>{user.location}</span>
                </div>
              )}
              {user.blog && (
                <div className="flex items-center gap-3">
                  <LinkIcon className="w-4 h-4 text-slate-400" />
                  <a
                    href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline text-blue-400 truncate"
                  >
                    {user.blog}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-slate-400" />
                <span>Ro'yxatdan o'tgan: {new Date(user.created_at).toLocaleDateString('uz-UZ')}</span>
              </div>
            </div>

            {/* GitHub profilini ochish tugmasi */}
            <div className="pt-4 border-t border-slate-700/60 flex justify-center">
              <a
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 active:bg-slate-700 text-white font-medium rounded-xl border border-slate-600/50 transition shadow-md"
              >
                <LinkIcon className="w-4 h-4 text-blue-400" />
                GitHub profilini ochish
              </a>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default GitHub;