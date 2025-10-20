from django.urls import path, re_path
from . import views

urlpatterns = [
    # root -> home.html
    path('', views.render_page, {'page': 'home.html'}, name='home'),
    # serve any top-level .html pages from the templates folder
    re_path(r'^(?P<page>[\w\-]+\.html)$', views.render_page, name='render_page'),
    # legacy/alias routes
    re_path(r'^(?P<alias>[\w\-]+(?:\.html)?)$', views.alias_redirect, name='alias_redirect'),
]
