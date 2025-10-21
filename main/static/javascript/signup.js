
      document.getElementById('signup-form').addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim().toLowerCase();
        const password = document.getElementById('password').value;

        const result = signup({ name, email, password });
        const msg = document.getElementById('message');
        if (result.success) {
          msg.textContent = 'Sign up successful — redirecting to login...';
          msg.className = 'message success';
          setTimeout(() => location.href = 'login.html', 1200);
        } else {
          msg.textContent = result.message;
          msg.className = 'message error';
        }
      });
