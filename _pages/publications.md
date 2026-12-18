---
layout: default
title: Publications
permalink: /publications/
---

{% assign papers = site.publications | sort: "date" | reverse %}
{% for paper in papers %}
## [{{ paper.title }}]({{ paper.url | relative_url }})

{{ paper.excerpt }}

{{ paper.citation }}
{% endfor %}
