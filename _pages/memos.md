---
layout: page
title: Moments
permalink: /memos/
---

<div class="memos-layout-wrapper">
  <div class="memo-container">
    {% assign last_month = "" %}
    {% for item in site.data.memos %}
      {% comment %} 月份锚点逻辑 {% endcomment %}
      {% assign current_month = item.date | date: "%Y-%m" %}
      {% if current_month != last_month %}
        <div id="month-{{ current_month }}"></div>
        {% assign last_month = current_month %}
      {% endif %}

      <div class="memo-item" style="border-bottom: 1px solid var(--global-divider-color); padding-bottom: 25px; margin-bottom: 25px;">
        <img src="/assets/img/profile/winter_avatar.png" class="memo-avatar">
    
        <div class="memo-body">
          <span class="memo-name">爱力酥</span>
          
          <div class="memo-content" style="margin: 10px 0;">
            {{ item.content }}
          </div>

          {% if item.images %}
            <div class="memo-gallery">
              {% for img_path in item.images %}
              <div class="memo-img-wrapper">
                {% assign safe_path = img_path | append: "" %}
                {% include figure.liquid 
                  path=safe_path 
                  class="memo-img" 
                  zoomable=true 
                %}
              </div>
              {% endfor %}
            </div>
          {% endif %}

          <div class="memo-footer" style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px;">
            <div style="font-size: 0.85rem; color: var(--global-text-color-light);">
              <span>{{ item.date }}</span>
              {% if item.location %}
                <span class="memo-loc" style="margin-left: 10px; color: #576b95;">{{ item.location }}</span>
              {% endif %}
            </div>

            {% assign memo_id = item.date | date: "%Y%m%d%H%M%S" %}
            <a href="javascript:void(0)" 
               class="memo-comment-btn" 
               style="color: #576b95; font-weight: 500; text-decoration: none; font-size: 0.9rem;"
               onclick="openComment('{{ memo_id }}', this)">
               💬 评论
            </a>
          </div>

          {% comment %} 评论占位锚点：Giscus 容器会搬家到这里 {% endcomment %}
          <div id="anchor-{{ memo_id }}" class="comment-anchor" style="margin-top: 15px;"></div>
        </div>
      </div>
    {% endfor %}
  </div>

  <aside class="memo-timeline-sidebar">
    <div class="timeline-sticky-card">
      <div class="timeline-title">时间轴</div>
      <ul class="timeline-list">
        {% assign grouped_memos = site.data.memos | group_by_exp: "item", "item.date | date: '%Y年%m月'" %}
        {% for group in grouped_memos %}
          {% assign month_id = group.items.first.date | date: "%Y-%m" %}
          <li>
            <a href="#month-{{ month_id }}" class="timeline-link">
              <span class="dot"></span>
              {{ group.name }}
              <span class="count">{{ group.items | size }}</span>
            </a>
          </li>
        {% endfor %}
      </ul>
    </div>
  </aside>
</div>

{% comment %} 
  全页面唯一的真实评论容器，初始隐藏 
{% endcomment %}
<div id="unified-giscus-container" style="display:none; padding: 15px; background: var(--global-code-bg-color); border-radius: 12px; border: 1px solid var(--global-divider-color);">
  <div class="giscus"></div>
</div>

<script>
let currentOpenId = null;

function openComment(id, btn) {
  const container = document.getElementById('unified-giscus-container');
  const anchor = document.getElementById('anchor-' + id);
  const giscusSlot = container.querySelector('.giscus'); // 获取真正的容器槽位
  
  // 1. 如果点击的是当前已打开的，就收起
  if (currentOpenId === id && container.style.display === 'block') {
    container.style.display = 'none';
    btn.innerText = '💬 评论';
    currentOpenId = null;
    return;
  }

  // --- 关键修改：搬家前先清空旧内容，防止看到上一条的评论 ---
  if (currentOpenId !== id) {
    giscusSlot.innerHTML = ''; 
  }

  // 2. 搬家
  anchor.appendChild(container);
  container.style.display = 'block';
  
  // 3. 重置所有按钮状态
  document.querySelectorAll('.memo-comment-btn').forEach(b => b.innerText = '💬 评论');
  btn.innerText = '收起评论';

  const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';

  // 4. 逻辑判断
  // 因为我们刚才清空了 innerHTML，所以这里一定会重新走“第一次加载”的逻辑
  // 这种方式虽然比 postMessage 慢零点几秒，但绝对不会产生“串词”的 Bug
  const script = document.createElement("script");
  script.src = "https://giscus.app/client.js";
  script.setAttribute("data-repo", "{{ site.giscus.repo }}");
  script.setAttribute("data-repo-id", "{{ site.giscus.repo_id }}");
  script.setAttribute("data-category", "{{ site.giscus.category }}");
  script.setAttribute("data-category-id", "{{ site.giscus.category_id }}");
  script.setAttribute("data-mapping", "specific");
  script.setAttribute("data-term", "Memo-" + id);
  script.setAttribute("data-theme", theme);
  script.setAttribute("data-reactions-enabled", "1");
  script.setAttribute("data-lang", "zh-CN");
  script.setAttribute("data-input-position", "top");
  script.crossOrigin = "anonymous";
  script.async = true;
  
  giscusSlot.appendChild(script);
  
  currentOpenId = id;
}
</script>