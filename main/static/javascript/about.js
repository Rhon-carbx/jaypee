 
      const logoutLink = document.getElementById('logout-link');
      const user = getCurrentUser();
      if (!user) logoutLink.style.display = 'none';
      if (logoutLink) logoutLink.addEventListener('click', function (e) { e.preventDefault(); logout(); window.location.href="{% url 'login' %}"; });
