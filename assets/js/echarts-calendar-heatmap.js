---
layout: none
---

(function() {
    var dataMap = new Map();

    // 补全缺失的日期范围计算函数
    function getDateRange() {
        var now = new Date();
        var lastYear = new Date();
        lastYear.setFullYear(now.getFullYear() - 1);
        var startDate = echarts.format.formatTime('yyyy-MM-dd', lastYear);
        var endDate = echarts.format.formatTime('yyyy-MM-dd', now);
        return [startDate, endDate];
    }

    function addEntry(date, title, url, categoryBase, dotColor) {
        if(!date) return;
        var d = date.split(' ')[0]; 
        if(!dataMap.has(d)) {
            dataMap.set(d, {val: categoryBase, items: []});
        }
        var entry = dataMap.get(d);
        entry.items.push({title: title, url: url, color: dotColor});
        entry.val = Math.max(entry.val, categoryBase);
    }

    // --- 动态加载数据 ---
    {% for cat in site.data.heatmap %}
        {% if cat.id == "memos" %}
            {% for item in site.data.memos %}
                (function() {
                    var d = '{{ item.date | date: "%Y-%m-%d" }}';
                    var t = '{{ item.content | strip_html | strip_newlines | truncate: 20 | escape }}';
                    var id = '{{ item.date | date: "%Y%m%d%H%M%S" }}';
                    var u = '{{ "/memos/" | relative_url }}#anchor-' + id;
                    addEntry(d, "{{ cat.prefix }} " + t, u, {{ cat.value_base }}, "{{ cat.color }}");
                })();
            {% endfor %}
        {% else %}
            {% assign collection = site[cat.id] %}
            {% for item in collection %}
                addEntry('{{ item.date | date: "%Y-%m-%d" }}', "{{ cat.prefix }} {{ item.title | escape | strip_newlines }}", '{{ item.url | relative_url }}', {{ cat.value_base }}, "{{ cat.color }}");
            {% endfor %}
        {% endif %}
    {% endfor %}

    var chartDom = document.getElementById('heatmap');
    if (!chartDom) return;
    var myChart = echarts.init(chartDom, null, { locale: "ZH" });

    var chartData = [];
    dataMap.forEach(function(v, k) {
        chartData.push([k, v.val + Math.min(v.items.length, 9)]);
    });

    var option = {
        tooltip: {
            padding: 10,
            backgroundColor: 'rgba(255, 255, 255, 0.96)',
            borderColor: '#eee',
            borderWidth: 1,
            enterable: true,
            formatter: function (p) {
                var date = p.data[0];
                var entry = dataMap.get(date);
                var res = '<strong style="color:#333;margin-bottom:8px;display:block;">' + date + '</strong>';
                entry.items.forEach(function(item) {
                    res += '<div style="margin:5px 0; font-size:12px;">';
                    res += '<span style="color:'+item.color+';margin-right:6px;">●</span>';
                    res += '<a href="' + item.url + '" style="color:#576b95;text-decoration:none;">' + item.title + '</a></div>';
                });
                return res;
            }
        },
        visualMap: {
            show: true,
            type: 'piecewise',
            orient: 'horizontal',
            left: 'center',
            bottom: 0,
            itemGap: 10,
            itemWidth: 10,
            textStyle: { color: '#999', fontSize: 11 },
            pieces: [
                {% assign sorted_heatmap = site.data.heatmap | sort: "value_base" | reverse %}
                {% for cat in sorted_heatmap %}
                { 
                  gte: {{ cat.value_base }}, 
                  lt: {{ cat.value_base | plus: 100 }}, 
                  color: '{{ cat.color }}', 
                  label: '{{ cat.label }}' 
                },
                {% endfor %}
            ],
            outOfRange: { color: '#f4f4f4' } 
        },
        calendar: {
            top: 50, left: 30, right: 30,
            cellSize: ['auto', 13],
            range: getDateRange(),
            itemStyle: {
                color: '#f4f4f4',      
                borderWidth: 2,        
                borderColor: '#fdfcf5', 
                borderRadius: 2        
            },
            yearLabel: { show: false },
            dayLabel: { nameMap: 'ZH', fontSize: 10, color: '#ccc' },
            monthLabel: { nameMap: 'ZH', fontSize: 10, color: '#ccc' },
            splitLine: { show: false }
        },
        series: {
            type: 'heatmap',
            coordinateSystem: 'calendar',
            data: chartData,
            itemStyle: { borderRadius: 2 }
        }
    };

    myChart.setOption(option);
    window.addEventListener('resize', function() { myChart.resize(); });
})();