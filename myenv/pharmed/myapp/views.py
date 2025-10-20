from django.shortcuts import render
from django.http import Http404


# Generic page renderer: given a page name (e.g. 'home.html'), render the template
# Only allow simple filenames to avoid directory traversal. Looks for templates in
# the configured templates directories (we point to 'templetes' in settings.py).
def render_page(request, page='home.html'):
	# security: allow only filenames with letters, numbers, -, _ and .html
	import re
	if not re.fullmatch(r"[A-Za-z0-9_\-]+\.html", page):
		raise Http404("Page not found")

	# template engine will search in TEMPLATES['DIRS'] and app templates
	try:
		return render(request, page)
	except Exception:
		# fallback: 404 if template missing
		raise Http404("Page not found")


def alias_redirect(request, alias):
	# map common legacy filenames to current templates
	mapping = {
		'consultation.html': 'online-consultation.html',
		'consultation': 'online-consultation.html',
		'healthcare.html': 'healthcare-essentials.html',
		'lab-tests.html': 'diagnostics.html',
		'health-packages.html': 'diagnostics.html',
		'track-order.html': 'order-tracking.html',
		'contact-us.html': 'contact.html',
		'privacy-policy.html': 'privacy.html',
		'terms-conditions.html': 'terms.html',
		'terms-of-service.html': 'terms.html',
		'booking.html': 'online-consultation.html',
	}

	target = mapping.get(alias)
	if not target:
		raise Http404("Page not found")
	return render(request, target)
