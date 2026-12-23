import { useEffect, useRef, useState } from 'react'
import {
  Bell, Bookmark, ChevronLeft, ChevronRight, Compass, Heart,
  Home, Menu, MessageCircle, MoreHorizontal, Plus, Search,
  Send, Settings, Share2, Smile, UserRound, X
} from 'lucide-react'

const image = (id, w = 900, h = 1100) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=85`

const initialPosts = [
  {
    id: 1, user: 'maya.uz', name: 'Maya Karimova',
    avatar: image('photo-1494790108377-be9c29b29330', 180, 180),
    location: 'Samarqand, Uzbekistan',
    photo: image('photo-1500530855697-b586d89ba3ee', 1000, 1200),
    likes: 2847, caption: 'Kechki quyosh bilan bahramand bo‘lish — vaqti keldi. 🌅',
    time: '2 soat oldin', liked: false, saved: false,
    comments: [{ user: 'azizbek', text: 'Dahshat! Bu joy qayer?' }, { user: 'nilu.uz', text: 'Ranglar juda ajoyib ✨' }]
  },
  {
    id: 2, user: 'tashkent.daily', name: 'Tashkent Daily',
    avatar: image('photo-1534528741775-53994a69daeb', 180, 180),
    location: 'Toshkent shahri',
    photo: image('photo-1449824913935-59a10b8d2000', 1000, 1200),
    likes: 5108, caption: 'Shahar ertalab tiniq havoga uyg‘ondi. Qaysi ko‘chanimi?',
    time: '5 soat oldin', liked: true, saved: false,
    comments: [{ user: 'dilshod', text: 'Bu joyni yaxshi bilaman!' }]
  },
  {
    id: 3, user: 'nomad.kitchen', name: 'The Nomad Table',
    avatar: image('photo-1500648767791-00dcc994a43e', 180, 180),
    location: 'Tashkent',
    photo: image('photo-1547592180-85f173990554', 1000, 1200),
    likes: 926, caption: 'Bugungi yangi taom! Tepadagi o‘tlar uy tomorqasidan.',
    time: '8 soat oldin', liked: false, saved: true,
    comments: [{ user: 'olivia', text: 'Retseptni kutib qoldim 😍' }]
  }
]

const bmwAvatar = image('photo-1555215695-3004980ad54e', 300, 300)

const stories = [
  { name: 'maya.uz', avatar: image('photo-1494790108377-be9c29b29330', 180, 180) },
  { name: 'tashkent', avatar: image('photo-1534528741775-53994a69daeb', 180, 180) },
  { name: 'aziz_photo', avatar: image('photo-1506794778202-cad84cf45f1d', 180, 180) },
  { name: 'nomad', avatar: image('photo-1500648767791-00dcc994a43e', 180, 180) },
  { name: 'sara_design', avatar: image('photo-1544005313-94ddf0286df2', 180, 180) },
  { name: 'tech.uz', avatar: image('photo-1507591064344-4c6ce005b128', 180, 180) }
]

const suggestions = [
  { name: 'nora.studio', detail: 'Sizni kuzatib boradi', avatar: image('photo-1531123897727-8f129e1688ce', 180, 180) },
  { name: 'samandar.dev', detail: 'Yangi tavsiya', avatar: image('photo-1507003211169-0a1dd7228f2d', 180, 180) },
  { name: 'green.uz', detail: 'Popular', avatar: image('photo-1488426862026-3ee34a7d66df', 180, 180) }
]

function Avatar({ src, size = 44, className = '' }) {
  return <img className={`avatar ${className}`} src={src} style={{ width: size, height: size }} alt="" />
}

function App() {
  const [loggedIn, setLoggedIn] = useState(() => localStorage.getItem('luma-session') === 'active')
  const [posts, setPosts] = useState(initialPosts)
  const [activeStory, setActiveStory] = useState(null)
  const [commentPostId, setCommentPostId] = useState(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [panel, setPanel] = useState(null)
  const [draft, setDraft] = useState('')
  const [toast, setToast] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  function notify(message) {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2200)
  }

  function togglePost(id, field) {
    setPosts(prev => prev.map(post => post.id === id
      ? { ...post, [field]: !post[field], likes: field === 'liked' ? post.likes + (post.liked ? -1 : 1) : post.likes }
      : post))
  }

  function addComment(id) {
    const text = draft.trim()
    if (!text) return
    setPosts(prev => prev.map(post => post.id === id
      ? { ...post, comments: [...post.comments, { user: 'humoyiddin', text }] }
      : post))
    setDraft('')
  }

  function login(username, password) {
    if (!username.trim() || !password.trim()) return false
    localStorage.setItem('luma-session', 'active')
    localStorage.setItem('luma-user', username.trim())
    setLoggedIn(true)
    return true
  }

  function logout() {
    localStorage.removeItem('luma-session')
    setLoggedIn(false)
  }

  if (!loggedIn) {
    return <LoginPage onLogin={login} />
  }

  function publishPost() {
    if (!draft.trim()) return notify('Post matnini kiriting')
    setPosts(prev => [{
      id: Date.now(), user: 'humoyiddin', name: 'Humoyiddin',
      avatar: bmwAvatar,
      location: 'Toshkent',
      photo: image('photo-1519501025264-65ba15a82390', 1000, 1200),
      likes: 0, caption: draft.trim(), time: 'Hozirgina', liked: false, saved: false, comments: []
    }, ...prev])
    setDraft('')
    setCreateOpen(false)
    notify('Post nashr qilindi')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => setPanel(null)}>
          <span>Instagram</span>
        </button>
        <nav>
          <NavItem icon={<Home />} label="Bosh sahifa" active={!panel} onClick={() => setPanel(null)} />
          <NavItem icon={<Search />} label="Qidiruv" onClick={() => setPanel('search')} />
          <NavItem icon={<Compass />} label="Ko‘rish" onClick={() => notify('Ko‘rinmalar sahifasi')} />
          <NavItem icon={<MessageCircle />} label="Xabarlar" badge="3" onClick={() => setPanel('messages')} />
          <NavItem icon={<Bell />} label="Bildirishnomalar" onClick={() => setPanel('notifications')} />
          <NavItem icon={<Plus />} label="Yaratish" onClick={() => setCreateOpen(true)} />
          <NavItem icon={<UserRound />} label="Profil" onClick={() => setPanel('profile')} />
        </nav>
        <NavItem icon={<Menu />} label="Boshqa" onClick={() => setPanel('menu')} />
      </aside>

      <main className="feed">
        <section className="stories" aria-label="Stories">
          <button className="story-arrow left" aria-label="Oldingi"><ChevronLeft size={18} /></button>
          {stories.map((story, i) => (
            <button className="story" key={story.name} onClick={() => setActiveStory(i)}>
              <span className={`story-ring ${story.own ? 'own' : ''}`}>
                <Avatar src={story.avatar} size={64} />
                {story.own && <span className="story-plus"><Plus size={12} /></span>}
              </span>
              <span>{story.name}</span>
            </button>
          ))}
          <button className="story-arrow right" aria-label="Keyingi"><ChevronRight size={18} /></button>
        </section>

        <div className="posts">
          {posts.map(post => (
            <article className="post" key={post.id}>
              <header className="post-header">
                <div className="post-author">
                  <Avatar src={post.avatar} size={42} />
                  <div>
                    <strong>{post.user}</strong>
                    {post.location && <span>{post.location}</span>}
                  </div>
                </div>
                <button className="icon-button" onClick={() => notify('Post menyusi')}><MoreHorizontal /></button>
              </header>

              <div className="post-media" onDoubleClick={() => !post.liked && togglePost(post.id, 'liked')}>
                <img src={post.photo} alt={post.caption} />
              </div>

              <div className="post-actions">
                <div>
                  <button className={`icon-button ${post.liked ? 'liked' : ''}`} onClick={() => togglePost(post.id, 'liked')}>
                    <Heart fill={post.liked ? 'currentColor' : 'none'} />
                  </button>
                  <button className="icon-button" onClick={() => setCommentPostId(post.id)} aria-label="Izohlar"><MessageCircle /></button>
                  <button className="icon-button" onClick={() => notify('Ulashish havolasi nusxalandi')}><Send /></button>
                </div>
                <button className="icon-button" onClick={() => togglePost(post.id, 'saved')}>
                  <Bookmark fill={post.saved ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="post-details">
                <strong>{post.likes.toLocaleString()} layk</strong>
                <p><strong>{post.user}</strong> {post.caption}</p>
                {post.comments.length > 0 && (
                  <button className="comments-link" onClick={() => setCommentPostId(post.id)}>
                    {post.comments.length} ta izohni ko‘rish
                  </button>
                )}
                {post.comments.length > 0 && (
                  <div className="comment-preview">
                    <p><strong>{post.comments[post.comments.length - 1].user}</strong> {post.comments[post.comments.length - 1].text}</p>
                  </div>
                )}
                <time>{post.time}</time>
              </div>

              <form className="comment-form" onSubmit={e => { e.preventDefault(); addComment(post.id) }}>
                <Smile size={20} />
                <input id={`comment-${post.id}`} value={draft} onChange={e => setDraft(e.target.value)} placeholder="Izoh qo‘shing..." />
                <button type="submit" disabled={!draft.trim()}>Yuborish</button>
              </form>
            </article>
          ))}
        </div>
      </main>

      <aside className="rightbar">
        <div className="account-row">
          <Avatar src={bmwAvatar} size={48} />
          <div><strong>humoyiddin</strong><span>Humoyiddin</span></div>
          <button onClick={() => setPanel('profile')}>O‘zgartirish</button>
        </div>
        <div className="suggestions-title"><strong>Siz uchun tavsiyalar</strong><button>Hammasi</button></div>
        {suggestions.map((item, i) => (
          <Suggestion key={item.name} item={item} />
        ))}
        <footer>
          Ma’lumot · Yordam · Matbuot · API · Ish · Maxfiylik ·
          <br />© 2026 LUMA SOCIAL
        </footer>
      </aside>

      {panel && <SidePanel panel={panel} onClose={() => setPanel(null)} notify={notify} onLogout={logout} />}
      {activeStory !== null && <StoryViewer story={stories[activeStory]} onClose={() => setActiveStory(null)} />}
      {commentPostId !== null && (() => {
        const post = posts.find(item => item.id === commentPostId)
        if (!post) return null
        return (
          <div className="comments-backdrop" onMouseDown={e => e.target === e.currentTarget && setCommentPostId(null)}>
            <section className="comments-sheet" aria-label="Izohlar">
              <header>
                <span />
                <strong>Izohlar</strong>
                <button className="icon-button" onClick={() => setCommentPostId(null)}><X /></button>
              </header>
              <div className="comments-list">
                <div className="comment-row">
                  <Avatar src={post.avatar} size={36} />
                  <p><strong>{post.user}</strong> {post.caption}</p>
                </div>
                {post.comments.map((comment, index) => (
                  <div className="comment-row" key={`${comment.user}-${index}`}>
                    <Avatar src={index % 2 ? post.avatar : image('photo-1506794778202-cad84cf45f1d', 180, 180)} size={36} />
                    <p><strong>{comment.user}</strong> {comment.text}</p>
                  </div>
                ))}
              </div>
              <form className="sheet-comment-form" onSubmit={e => { e.preventDefault(); addComment(post.id) }}>
                <Avatar src={bmwAvatar} size={32} />
                <input value={draft} onChange={e => setDraft(e.target.value)} placeholder={`${post.user}ga izoh yozing...`} />
                <button type="submit" disabled={!draft.trim()}>Yuborish</button>
              </form>
            </section>
          </div>
        )
      })()}
      {createOpen && (
        <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setCreateOpen(false)}>
          <div className="create-modal">
            <header><strong>Yangi post yaratish</strong><button className="icon-button" onClick={() => setCreateOpen(false)}><X /></button></header>
            <div className="create-preview"><img src={image('photo-1519501025264-65ba15a82390', 1000, 1200)} alt="" /></div>
            <textarea value={draft} onChange={e => setDraft(e.target.value)} placeholder="Post haqida yozing..." />
            <button className="publish-button" onClick={publishPost}>Nashr qilish</button>
          </div>
        </div>
      )}
      {toast && <div className="toast">{toast}</div>}
      <button className="mobile-create" onClick={() => setCreateOpen(true)}><Plus /></button>
    </div>
  )
}

function NavItem({ icon, label, active, badge, onClick }) {
  return <button className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}>{icon}<span>{label}</span>{badge && <b>{badge}</b>}</button>
}

function Suggestion({ item }) {
  const [following, setFollowing] = useState(false)
  return (
    <div className="suggestion">
      <Avatar src={item.avatar} size={40} />
      <div><strong>{item.name}</strong><span>{item.detail}</span></div>
      <button className={following ? 'following' : ''} onClick={() => setFollowing(v => !v)}>
        {following ? 'Kuzatilmoqda' : 'Kuzatish'}
      </button>
    </div>
  )
}

function SidePanel({ panel, onClose, notify, onLogout }) {
  const titles = { search: 'Qidiruv', messages: 'Xabarlar', notifications: 'Bildirishnomalar', profile: 'Profil', menu: 'Sozlamalar' }
  return (
    <aside className="side-panel">
      <header><strong>{titles[panel]}</strong><button className="icon-button" onClick={onClose}><X /></button></header>
      {panel === 'search' && (
        <div className="panel-content">
          <label className="search-box"><Search size={18} /><input placeholder="Qidirish" /></label>
          <div className="recent"><strong>Yaqinda</strong><button onClick={() => notify('Tarix tozalandi')}>Tozalash</button></div>
          {suggestions.map(item => <Suggestion key={item.name} item={item} />)}
        </div>
      )}
      {panel === 'messages' && (
        <div className="panel-content chat-list">
          {[['maya.uz', 'Salom!'], ['nora.studio', 'Rasmni ko‘rdingizmi?'], ['aziz_photo', 'Hozirgina yubordim']].map(([name, text]) =>
            <button className="chat-row" key={name}><Avatar src={image('photo-1494790108377-be9c29b29330', 180, 180)} /><div><strong>{name}</strong><span>{text}</span></div></button>)}
        </div>
      )}
      {panel === 'notifications' && (
        <div className="panel-content notification-list">
          {[['maya.uz', 'sizning postingizni yoqtirdi', '1 daqiqa'], ['nora.studio', 'sizni kuzatishni boshladi', '2 soat'], ['aziz_photo', 'izoh qoldirdi: "Zo‘r!"', 'Bugun']].map(([name, text, time]) =>
            <div className="notification" key={name}><Avatar src={image('photo-1494790108377-be9c29b29330', 180, 180)} /><p><strong>{name}</strong> {text}<span>{time}</span></p></div>)}
        </div>
      )}
      {panel === 'profile' && (
        <div className="profile-panel">
          <Avatar src={bmwAvatar} size={86} />
          <strong>humoyiddin</strong><span>Humoyiddin</span>
          <div className="profile-stats"><div><strong>0</strong><span>Post</span></div><div><strong>0</strong><span>Kuzatuvchi</span></div><div><strong>0</strong><span>Kuzatilmoqda</span></div></div>
          <button onClick={() => notify('Profil tahrirlash ochildi')}>Profilni tahrirlash</button>
        </div>
      )}
      {panel === 'menu' && (
        <div className="menu-list">
          <button><Settings /> Sozlamalar</button><button><Bookmark /> Saqlanganlar</button><button><Heart /> Faoliyat</button>
          <button onClick={onLogout}>Chiqish</button>
        </div>
      )}
    </aside>
  )
}

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    if (!onLogin(username, password)) {
      setError('Username va parolni kiriting')
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <button className="auth-brand" type="button" aria-label="Instagram">Instagram</button>
        <form onSubmit={submit}>
          <input
            value={username}
            onChange={event => setUsername(event.target.value)}
            placeholder="Telefon raqam, username yoki email"
            autoComplete="username"
          />
          <input
            type="password"
            value={password}
            onChange={event => setPassword(event.target.value)}
            placeholder="Parol"
            autoComplete="current-password"
          />
          {error && <p className="auth-error">{error}</p>}
          <button className="auth-submit" type="submit">Kirish</button>
        </form>
        <div className="auth-divider"><span />yoki<span /></div>
        <button className="auth-demo" type="button" onClick={() => onLogin('humoyiddin', 'demo')}>
          Demo akkaunt bilan kirish
        </button>
      </section>
      <section className="auth-signup">
        <p>Akkauntingiz yo‘qmi? <button type="button">Ro‘yxatdan o‘tish</button></p>
      </section>
    </main>
  )
}

function StoryViewer({ story, onClose }) {
  return (
    <div className="story-modal" onClick={onClose}>
      <div className="story-card" onClick={e => e.stopPropagation()}>
        <div className="story-progress"><span /></div>
        <header><Avatar src={story.avatar} size={36} /><strong>{story.name}</strong><button onClick={onClose}><X /></button></header>
        <img src={image('photo-1500534314209-a25ddb2bd429', 900, 1400)} alt="" />
        <form onSubmit={e => e.preventDefault()}><input placeholder="Javob yozing..." /><Send size={20} /></form>
      </div>
    </div>
  )
}

export default App
