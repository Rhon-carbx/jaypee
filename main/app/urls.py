from django.urls import path
from . import views

urlpatterns = [
    path('login', views.login_view, name='login'),
    path('signup', views.signup_view, name='signup'),
    path('index', views.index_view, name='index'),
    path('contact', views.contact_view, name='contact'),
    path('about/', views.about_view, name='about'),
    ]