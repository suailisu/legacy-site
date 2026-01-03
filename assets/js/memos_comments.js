/**
 * 朋友圈每一条动态独立加载 Giscus 评论的脚本
 * @param {string} id - Memo 的唯一时间戳 ID
 * @param {HTMLElement} btn - 点击的按钮元素
 * @param {Object} config - 从 Liquid 传入的 Giscus 配置
 */
function loadMemosComment(id, btn, config) {
    const container = document.getElementById('giscus-' + id);

    console.log("按钮点击了！ID是：" + id);
    
    // 1. 切换显示/隐藏逻辑
    if (container.style.display === 'block') {
        container.style.display = 'none';
        btn.innerText = '💬 评论';
        return;
    }
  
    // 2. 如果已经加载过内容了，直接显示
    if (container.innerHTML !== "") {
        container.style.display = 'block';
        btn.innerText = '收起评论';
        return;
    }
  
    // 3. 第一次加载，动态创建脚本
    container.style.display = 'block';
    btn.innerText = '加载中...';
  
    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    
    // 使用传入的配置对象
    script.setAttribute("data-repo", config.repo);
    script.setAttribute("data-repo-id", config.repoId);
    script.setAttribute("data-category", config.category);
    script.setAttribute("data-category-id", config.categoryId);
    
    script.setAttribute("data-mapping", "specific");
    script.setAttribute("data-term", "Memo-" + id); // 核心：每条朋友圈独立讨论帖
    
    script.setAttribute("data-strict", "1");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "top");
    
    // 根据主题当前模式自动选择颜色
    const currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    script.setAttribute("data-theme", currentTheme);
    
    script.setAttribute("data-lang", "zh-CN");
    script.crossOrigin = "anonymous";
    script.async = true;
  
    container.appendChild(script);
    
    script.onload = () => {
      btn.innerText = '收起评论';
    };
}