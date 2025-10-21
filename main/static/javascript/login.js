
      document.getElementById('login-form').addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('email').value.trim().toLowerCase();
        const password = document.getElementById('password').value;

        const result = login({ email, password });
        const msg = document.getElementById('message');
        if (result.success) {
          msg.textContent = 'Login successful — redirecting to home...';
          msg.className = 'message success';
          setTimeout(() => location.href = 'index.html', 800);
        } else {
          msg.textContent = result.message;
          msg.className = 'message error';
        }
      });

      // If the user tapped 'Log in' from another page, a link could pass ?redirect=... but here
      // we simply redirect to index.html on success per the request