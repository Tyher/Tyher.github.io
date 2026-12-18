---
layout: default
title: Sitemap
permalink: /sitemap/
---

<ul>
  <li><a href="{{ '/' | relative_url }}">{{ site.title }}</a></li>
  <li>
    <a href="{{ '/publications/' | relative_url }}">Publications</a>
    <ul>
      {% assign papers = site.publications | sort: "date" | reverse %}
      {% for paper in papers %}
        <li><a href="{{ paper.url | relative_url }}">{{ paper.title | escape }}</a></li>
      {% endfor %}
    </ul>
  </li>
</ul>
