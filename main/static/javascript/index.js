
			// Show current user if any and wire logout link
			const userArea = document.getElementById('user-area');
			const loginLink = document.getElementById('login-link');
			const logoutLink = document.getElementById('logout-link');
			const user = getCurrentUser();

			function updateUI() {
				if (user) {
					if (loginLink) loginLink.style.display = 'none';
					if (logoutLink) logoutLink.style.display = 'inline-block';
					userArea.innerHTML = `<div class="signed-in">Signed in as <strong>${user.name}</strong> (<em>${user.email}</em>)</div>`;
				} else {
					if (logoutLink) logoutLink.style.display = 'none';
					if (loginLink) loginLink.style.display = '';
					userArea.innerHTML = '';
				}
			}

			updateUI();

			if (logoutLink) {
				logoutLink.addEventListener('click', function (e) {
					e.preventDefault();
					logout();
					window.location.href = 'login.html';
				});
			}
