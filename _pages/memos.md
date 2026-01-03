---
layout: page
title: Moments
permalink: /memos/
---

<div class="memo-container">
  {% for item in site.data.memos %}
  <div class="memo-item">
    <img src="/assets/img/profile/winter_avatar.png" class="memo-avatar">
    
    <div class="memo-body">
      <span class="memo-name">爱力酥</span>
      
      <div class="memo-content">
        {{ item.content }}
      </div>

      {% if item.images %}
        <div class="memo-gallery">
        {% for img_path in item.images %}
        <div class="memo-img-wrapper">
          {% include figure.liquid 
            path=img_path 
            class="memo-img" 
            zoomable=true 
          %}
        </div>
        {% endfor %}
      </div>
      {% endif %}

      <div class="memo-footer">
        <span>{{ item.date }}</span>
        {% if item.location %}
        <span class="memo-loc">{{ item.location }}</span>
        {% endif %}
      </div>
    </div>
  </div>
  {% endfor %}
</div>