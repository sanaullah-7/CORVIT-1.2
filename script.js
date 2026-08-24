
  (function() {
    // DOM refs
    const signinTab = document.getElementById('signinTab');
    const signupTab = document.getElementById('signupTab');
    const signinForm = document.getElementById('signinForm');
    const signupForm = document.getElementById('signupForm');
    const signinMsg = document.getElementById('signinMessage');
    const signupMsg = document.getElementById('signupMessage');

    // toggle forms
    function setActiveForm(formType) {
      if (formType === 'signin') {
        signinForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
        signinTab.classList.add('active');
        signupTab.classList.remove('active');
        signinMsg.textContent = '';
        signupMsg.textContent = '';
      } else {
        signupForm.classList.remove('hidden');
        signinForm.classList.add('hidden');
        signupTab.classList.add('active');
        signinTab.classList.remove('active');
        signinMsg.textContent = '';
        signupMsg.textContent = '';
      }
    }

    signinTab.addEventListener('click', function(e) {
      e.preventDefault();
      setActiveForm('signin');
    });
    signupTab.addEventListener('click', function(e) {
      e.preventDefault();
      setActiveForm('signup');
    });

    // ---------- LOCAL STORAGE helpers ----------
    function getUsers() {
      const stored = localStorage.getItem('petals_users');
      if (!stored) return [];
      try { return JSON.parse(stored); } catch { return []; }
    }

    function saveUsers(users) {
      localStorage.setItem('petals_users', JSON.stringify(users));
    }

    // seed demo user if empty (optional but handy)
    function seedDemoUser() {
      const users = getUsers();
      if (users.length === 0) {
        users.push({
          fullname: 'David Golight',
          email: 'demo@petals.com',
          password: 'petals123'
        });
        saveUsers(users);
      }
    }
    seedDemoUser();

    // ---------- SIGN IN ----------
    signinForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('signinEmail').value.trim();
      const password = document.getElementById('signinPassword').value.trim();
      signinMsg.textContent = '';

      if (!email || !password) {
        signinMsg.textContent = 'Please fill in both fields.';
        return;
      }

      const users = getUsers();
      const found = users.find(u => u.email === email && u.password === password);
      if (found) {
        signinMsg.style.color = '#2f6b4a';
        signinMsg.textContent = `✅ Welcome back, ${found.fullname || 'friend'}! (stored)`;
        // you could redirect or show success
      } else {
        signinMsg.style.color = '#b15e3a';
        signinMsg.textContent = '❌ No matching account. Check email/password.';
      }
    });

    // ---------- SIGN UP ----------
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const fullname = document.getElementById('signupFullname').value.trim();
      const email = document.getElementById('signupEmail').value.trim();
      const password = document.getElementById('signupPassword').value.trim();
      signupMsg.textContent = '';

      if (!fullname || !email || !password) {
        signupMsg.textContent = 'All fields are required.';
        return;
      }
      if (password.length < 4) {
        signupMsg.textContent = 'Password must be at least 4 characters.';
        return;
      }

      let users = getUsers();
      // check duplicate email
      if (users.some(u => u.email === email)) {
        signupMsg.style.color = '#b15e3a';
        signupMsg.textContent = '⚠️ Email already registered. Please sign in.';
        return;
      }

      // save new user
      users.push({ fullname, email, password });
      saveUsers(users);
      signupMsg.style.color = '#2f6b4a';
      signupMsg.textContent = `✅ Account created for ${fullname}! You can now sign in.`;
      // Optionally clear fields
      document.getElementById('signupFullname').value = '';
      document.getElementById('signupEmail').value = '';
      document.getElementById('signupPassword').value = '';
      // auto switch to signin? we'll keep user on signup but show message.
      // but we can also prefill signin? not needed.
    });

    // small extra: social buttons just show a hint
    document.querySelectorAll('.social-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const provider = this.innerText.trim();
        alert(`🔐 ${provider} authentication (demo) – you would integrate OAuth.`);
      });
    });

    // default: signin active (already set in html)
    // ensure signin is visible
    setActiveForm('signin');
  })();
