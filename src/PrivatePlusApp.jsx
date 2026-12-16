import React, { useState, useEffect } from 'react';
import {
  Shield, Lock, Eye, EyeOff, Crown, Sparkles, MessageCircle, Wallet,
  PlusCircle, Search, Bell, CheckCircle2, Flame, Heart, Bookmark,
  Send, DollarSign, Users, Settings, LogOut, AlertTriangle, TrendingUp,
  Sliders, Server, Database, KeyRound, UserCheck, Ban, Check
} from 'lucide-react';

const STORAGE_KEY = 'private_plus_production_db_v1';

const INITIAL_USERS = [
  {
    id: 'usr-admin-01',
    email: 'admin@privateplus.vip',
    password: 'admin123',
    username: 'Fondateur_PrivatePlus',
    role: 'admin',
    kycStatus: 'verified',
    wallet: 0,
    subPrice: 0,
    bio: 'Compte Propriétaire & Administrateur Principal de la plateforme.',
    banned: false,
  },
  {
    id: 'usr-creator-01',
    email: 'elena@privateplus.vip',
    password: 'demo123',
    username: 'Elena_Noir',
    role: 'creator',
    kycStatus: 'verified',
    wallet: 1420.50,
    subPrice: 19.99,
    bio: 'Modèle & Photographe artistique. Coulisses privées, shootings nocturnes et échanges VIP.',
    banned: false,
  },
  {
    id: 'usr-creator-02',
    email: 'aria@privateplus.vip',
    password: 'demo123',
    username: 'Aria_Velvet',
    role: 'creator',
    kycStatus: 'verified',
    wallet: 890.00,
    subPrice: 14.99,
    bio: 'Créatrice exclusive 18+. Contenus à la carte et vidéos personnalisées sur demande.',
    banned: false,
  },
  {
    id: 'usr-fan-01',
    email: 'membre@privateplus.vip',
    password: 'demo123',
    username: 'Alex_VIP',
    role: 'fan',
    kycStatus: 'verified',
    wallet: 120.00,
    subPrice: 0,
    bio: 'Membre Cercle Noir.',
    banned: false,
  }
];

const INITIAL_POSTS = [
  {
    id: 'post-101',
    creatorId: 'usr-creator-01',
    creatorName: 'Elena_Noir',
    title: 'Session Minuit — Penthouse Paris (Série Non Censurée)',
    caption: 'Aperçu libre pour la communauté. La suite complète HD de 18 photos est disponible en accès VIP ou à l’acte.',
    visibility: 'public',
    price: 0,
    likes: 342,
    palette: ['#f43f5e', '#881337'],
    createdAt: 'Il y a 2h',
  },
  {
    id: 'post-102',
    creatorId: 'usr-creator-01',
    creatorName: 'Elena_Noir',
    title: 'Vidéo Privée Backstage — Après le défilé (08:45)',
    caption: 'Contenu exclusif réservé à mes abonnés actifs du Cercle Privé.',
    visibility: 'subscribers',
    price: 0,
    likes: 518,
    palette: ['#d946ef', '#4c1d95'],
    createdAt: 'Il y a 5h',
  },
  {
    id: 'post-103',
    creatorId: 'usr-creator-02',
    creatorName: 'Aria_Velvet',
    title: 'Pack Collector Velvet — Édition Limitée',
    caption: 'Déblocage immédiat à l’acte (PPV) sans abonnement obligatoire. Filigrane sécurisé inclus.',
    visibility: 'ppv',
    price: 15.00,
    likes: 629,
    palette: ['#f59e0b', '#78350f'],
    createdAt: 'Hier',
  }
];

function ArtVisual({ palette = ['#f43f5e', '#4c1d95'], locked = false, watermark = '' }) {
  return (
    <div
      className="relative w-full h-72 rounded-xl overflow-hidden flex items-center justify-center select-none border border-zinc-800"
      style={{
        background: `radial-gradient(circle at 25% 25%, ${palette[0]}55, transparent 55%), radial-gradient(circle at 80% 75%, ${palette[1]}88, #09090b 85%)`
      }}
    >
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
      {locked ? (
        <div className="z-10 flex flex-col items-center text-center p-6 backdrop-blur-md bg-black/50 rounded-2xl border border-white/10">
          <Lock className="w-8 h-8 text-rose-400 mb-2" />
          <span className="text-sm font-semibold text-white">Contenu Privé Verrouillé</span>
          <span className="text-xs text-zinc-400 mt-1">Protection DRM & Filigrane actif</span>
        </div>
      ) : (
        <div className="z-10 flex flex-col items-center text-center p-4">
          <Sparkles className="w-10 h-10 text-rose-400 mb-2 opacity-80" />
          <span className="text-xs uppercase tracking-widest text-zinc-300 font-medium">Média HD Débloqué</span>
        </div>
      )}
      {watermark && (
        <div className="absolute bottom-2 right-3 text-[10px] font-mono text-white/30 pointer-events-none">
          DRM • {watermark}
        </div>
      )}
    </div>
  );
}

export default function PrivatePlusApp() {
  const [ageVerified, setAgeVerified] = useState(false);
  const [discreetMode, setDiscreetMode] = useState(false);
  const [pinLocked, setPinLocked] = useState(false);
  const [pinInput, setPinInput] = useState('');

  const [db, setDb] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      users: INITIAL_USERS,
      posts: INITIAL_POSTS,
      subscriptions: [],
      unlockedPosts: [],
      transactions: [
        {
          id: 'tx-init-1',
          buyerName: 'Alex_VIP',
          creatorName: 'Elena_Noir',
          type: 'Abonnement VIP',
          gross: 19.99,
          commission: 4.00,
          creatorNet: 15.99,
          date: 'Aujourd’hui'
        }
      ],
      messages: [
        { id: 'm1', sender: 'Elena_Noir', text: 'Bienvenue sur Private+ ! Dis-moi quel contenu exclusif tu aimerais voir.' }
      ],
      commissionRate: 20,
      payoutFee: 2.50,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch {}
  }, [db]);

  const [currentUserId, setCurrentUserId] = useState(null);
  const currentUser = db.users.find(u => u.id === currentUserId) || null;

  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({ email: '', password: '', username: '', role: 'fan' });
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('feed');
  const [toast, setToast] = useState('');

  const [newPost, setNewPost] = useState({ title: '', caption: '', visibility: 'subscribers', price: 12 });
  const [chatInput, setChatInput] = useState('');
  const [topupAmount, setTopupAmount] = useState(50);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && currentUser) setPinLocked(prev => !prev);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentUser]);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    if (authMode === 'login') {
      const found = db.users.find(
        u => u.email.toLowerCase() === authForm.email.trim().toLowerCase() && u.password === authForm.password
      );
      if (!found) return setAuthError('Identifiants invalides.');
      if (found.banned) return setAuthError('Ce compte a été suspendu par la modération.');
      setCurrentUserId(found.id);
      setActiveTab(found.role === 'admin' ? 'admin' : 'feed');
      notify(`Bienvenue sur Private+, ${found.username}`);
    } else {
      if (!authForm.username.trim() || !authForm.email.trim() || authForm.password.length < 4) {
        return setAuthError('Veuillez remplir tous les champs (mot de passe 4 caractères min).');
      }
      if (db.users.some(u => u.email.toLowerCase() === authForm.email.trim().toLowerCase())) {
        return setAuthError('Cet email est déjà utilisé.');
      }
      const created = {
        id: 'usr-' + Date.now(),
        email: authForm.email.trim(),
        password: authForm.password,
        username: authForm.username.trim().replace(/\s+/g, '_'),
        role: authForm.role,
        kycStatus: authForm.role === 'creator' ? 'pending' : 'verified',
        wallet: authForm.role === 'fan' ? 25.00 : 0.00,
        subPrice: 14.99,
        bio: authForm.role === 'creator' ? 'Nouveau créateur vérifié sur Private+.' : 'Membre VIP Private+.',
        banned: false,
      };
      setDb(prev => ({ ...prev, users: [created, ...prev.users] }));
      setCurrentUserId(created.id);
      setActiveTab(created.role === 'creator' ? 'studio' : 'feed');
      notify(authForm.role === 'fan' ? 'Compte créé avec 25 € de crédits offerts !' : 'Compte Créateur créé ! Dossier KYC soumis.');
    }
  };

  const quickLogin = (email) => {
    const found = db.users.find(u => u.email === email);
    if (found) {
      setCurrentUserId(found.id);
      setActiveTab(found.role === 'admin' ? 'admin' : 'feed');
      notify(`Connecté en tant que ${found.username}`);
    }
  };

  const processPayment = (creatorId, amount, typeLabel, onSuccess) => {
    if (!currentUser) return;
    if (currentUser.wallet < amount) {
      notify('Solde insuffisant. Rechargez votre portefeuille VIP.');
      setActiveTab('wallet');
      return;
    }
    const creator = db.users.find(u => u.id === creatorId);
    const commission = Number(((amount * db.commissionRate) / 100).toFixed(2));
    const creatorNet = Number((amount - commission).toFixed(2));

    setDb(prev => ({
      ...prev,
      users: prev.users.map(u => {
        if (u.id === currentUser.id) return { ...u, wallet: Number((u.wallet - amount).toFixed(2)) };
        if (u.id === creatorId) return { ...u, wallet: Number((u.wallet + creatorNet).toFixed(2)) };
        return u;
      }),
      transactions: [
        {
          id: 'tx-' + Date.now(),
          buyerName: currentUser.username,
          creatorName: creator ? creator.username : 'Créateur',
          type: typeLabel,
          gross: amount,
          commission,
          creatorNet,
          date: 'À l’instant'
        },
        ...prev.transactions
      ]
    }));
    onSuccess();
    notify(`Paiement validé (${amount.toFixed(2)} €) — Commission plateforme : ${commission.toFixed(2)} €`);
  };

  const isPostUnlocked = (post) => {
    if (!currentUser) return false;
    if (currentUser.role === 'admin' || post.creatorId === currentUser.id) return true;
    if (post.visibility === 'public') return true;
    if (post.visibility === 'subscribers') {
      return db.subscriptions.some(s => s.fanId === currentUser.id && s.creatorId === post.creatorId);
    }
    if (post.visibility === 'ppv') {
      return db.unlockedPosts.includes(`${currentUser.id}:${post.id}`);
    }
    return false;
  };

  const handlePublish = (e) => {
    e.preventDefault();
    if (!newPost.title.trim()) return;
    const post = {
      id: 'post-' + Date.now(),
      creatorId: currentUser.id,
      creatorName: currentUser.username,
      title: newPost.title.trim(),
      caption: newPost.caption.trim() || 'Publication exclusive sur Private+.',
      visibility: newPost.visibility,
      price: newPost.visibility === 'ppv' ? Number(newPost.price) : 0,
      likes: 1,
      palette: ['#e11d48', '#312e81'],
      createdAt: 'À l’instant',
    };
    setDb(prev => ({ ...prev, posts: [post, ...prev.posts] }));
    setNewPost({ title: '', caption: '', visibility: 'subscribers', price: 12 });
    setActiveTab('feed');
    notify('Contenu publié avec protection DRM !');
  };

  if (!ageVerified) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-zinc-900/90 border border-zinc-800 rounded-2xl p-8 text-center shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto mb-5">
            <Shield className="w-7 h-7 text-rose-500" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Private<span className="text-rose-500">+</span></h1>
          <p className="text-xs uppercase tracking-widest text-zinc-400 mt-1">Accès Réservé aux Adultes (18+)</p>
          <p className="text-sm text-zinc-300 mt-5 leading-relaxed">
            Cette plateforme héberge des contenus exclusifs réservés à un public majeur. En entrant, vous certifiez avoir au moins 18 ans et accepter le respect strict des droits d’auteur (filigrane DRM actif).
          </p>
          <button
            onClick={() => setAgeVerified(true)}
            className="mt-6 w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold transition"
          >
            J’ai 18 ans ou plus — Entrer sur Private+
          </button>
        </div>
      </div>
    );
  }

  if (pinLocked) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center p-4">
        <div className="max-w-sm w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center">
          <Lock className="w-8 h-8 text-rose-500 mx-auto mb-3" />
          <h2 className="text-lg font-bold text-white">Session Verrouillée</h2>
          <p className="text-xs text-zinc-400 mt-1">Entrez n’importe quel code (ex: 1234) pour déverrouiller</p>
          <input
            type="password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="••••"
            className="mt-4 w-full text-center tracking-widest bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 text-white"
          />
          <button
            onClick={() => { setPinLocked(false); setPinInput(''); }}
            className="mt-4 w-full py-2.5 rounded-xl bg-rose-600 text-white font-medium"
          >
            Déverrouiller
          </button>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-white">Private<span className="text-rose-500">+</span></h1>
              <p className="text-xs text-zinc-400">Réseau social privé & monétisation créateurs</p>
            </div>
            <Crown className="w-7 h-7 text-amber-400" />
          </div>

          <div className="grid grid-cols-2 gap-2 bg-zinc-950 p-1 rounded-xl mb-5 border border-zinc-800">
            <button
              onClick={() => setAuthMode('login')}
              className={`py-2 text-xs font-semibold rounded-lg transition ${authMode === 'login' ? 'bg-zinc-800 text-white' : 'text-zinc-400'}`}
            >
              Connexion
            </button>
            <button
              onClick={() => setAuthMode('register')}
              className={`py-2 text-xs font-semibold rounded-lg transition ${authMode === 'register' ? 'bg-zinc-800 text-white' : 'text-zinc-400'}`}
            >
              Créer un compte
            </button>
          </div>

          {authError && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-3">
            {authMode === 'register' && (
              <>
                <input
                  type="text"
                  placeholder="Nom d’utilisateur (pseudo)"
                  value={authForm.username}
                  onChange={e => setAuthForm({ ...authForm, username: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white"
                />
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAuthForm({ ...authForm, role: 'fan' })}
                    className={`p-2.5 rounded-xl border text-xs font-medium text-left ${authForm.role === 'fan' ? 'border-rose-500 bg-rose-500/10 text-white' : 'border-zinc-800 text-zinc-400'}`}
                  >
                    Membre VIP (Fan)
                    <span className="block text-[10px] text-zinc-400 mt-0.5">+25 € crédits offerts</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthForm({ ...authForm, role: 'creator' })}
                    className={`p-2.5 rounded-xl border text-xs font-medium text-left ${authForm.role === 'creator' ? 'border-amber-500 bg-amber-500/10 text-white' : 'border-zinc-800 text-zinc-400'}`}
                  >
                    Créateur 18+
                    <span className="block text-[10px] text-zinc-400 mt-0.5">Monétisation & KYC</span>
                  </button>
                </div>
              </>
            )}
            <input
              type="email"
              placeholder="Adresse email"
              value={authForm.email}
              onChange={e => setAuthForm({ ...authForm, email: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white"
            />
            <input
              type="password"
              placeholder="Mot de passe"
              value={authForm.password}
              onChange={e => setAuthForm({ ...authForm, password: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold transition"
            >
              {authMode === 'login' ? 'Accéder à mon espace' : 'Créer mon compte sécurisé'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-zinc-800 space-y-2">
            <p className="text-[11px] text-zinc-400 text-center">Accès rapide démonstration en 1 clic :</p>
            <button
              onClick={() => quickLogin('admin@privateplus.vip')}
              className="w-full py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-semibold"
            >
              Accès Propriétaire / Admin (Gérer mes Commissions)
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => quickLogin('elena@privateplus.vip')}
                className="py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-200"
              >
                Compte Créatrice
              </button>
              <button
                onClick={() => quickLogin('membre@privateplus.vip')}
                className="py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-200"
              >
                Compte Membre VIP
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const totalCommissions = db.transactions.reduce((acc, t) => acc + t.commission, 0);
  const totalGross = db.transactions.reduce((acc, t) => acc + t.gross, 0);

  return (
    <div className={`min-h-screen bg-[#09090b] text-zinc-100 ${discreetMode ? 'blur-md hover:blur-none transition-all duration-300' : ''}`}>
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-zinc-900 border border-rose-500/40 text-white px-4 py-3 rounded-xl shadow-2xl text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-rose-400" />
          {toast}
        </div>
      )}

      <header className="sticky top-0 z-30 bg-[#09090b]/90 backdrop-blur-md border-b border-zinc-800/80">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold tracking-tight text-white">Private<span className="text-rose-500">+</span></span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">
              {currentUser.role === 'admin' ? 'Propriétaire' : currentUser.role === 'creator' ? 'Créateur' : 'Membre VI
