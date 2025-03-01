---
layout: page
title: 破阵乐
permalink: /games/
description:
nav: false
toc:
  sidebar: right
---

{% assign games_by_year = site.games | group_by_exp: "game", "game.date | date: '%Y'" %}
{% assign sorted_years = games_by_year | sort: "name" | reverse %}

<div class="games">
    {% for year in sorted_years %}
        <h2 class="year">{{ year.name }}</h2>
        {% assign games = year.items | sort: "date" | reverse %}
        <div class="grid">
        {% for game in games %}
            {% include game.liquid game=game %}
        {% endfor %}
        </div>
    {% endfor %}
</div>
