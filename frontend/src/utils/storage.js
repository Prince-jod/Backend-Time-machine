// Where the login session lives.
// "Remember me" ON  -> localStorage   (survives closing the browser)
// "Remember me" OFF -> sessionStorage (cleared when the tab closes)
const TOKEN_KEY = 'atm_token'
const USER_KEY = 'atm_user'

function readFrom(store, key) {
  try { return store.getItem(key) } catch { return null }
}

export function getToken() {
  return readFrom(localStorage, TOKEN_KEY) || readFrom(sessionStorage, TOKEN_KEY)
}

export function getStoredUser() {
  const raw = readFrom(localStorage, USER_KEY) || readFrom(sessionStorage, USER_KEY)
  try { return raw ? JSON.parse(raw) : null } catch { return null }
}

export function saveSession(token, user, remember) {
  clearSession()
  const store = remember ? localStorage : sessionStorage
  store.setItem(TOKEN_KEY, token)
  store.setItem(USER_KEY, JSON.stringify(user))
}

export function clearSession() {
  for (const store of [localStorage, sessionStorage]) {
    try {
      store.removeItem(TOKEN_KEY)
      store.removeItem(USER_KEY)
    } catch { /* storage unavailable */ }
  }
}

// JWTs carry their expiry date inside. We read it so the app can log the
// user out cleanly instead of waiting for a 401 error.
export function isTokenExpired(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    return payload.exp ? payload.exp * 1000 < Date.now() : false
  } catch {
    return true
  }
}
