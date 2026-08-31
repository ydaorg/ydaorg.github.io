/**
 * Project Proposal Automation System
 * Version: 1.0
 * Features: Auto TOC, Auto Pagination, Anti-Copy Protection
 */

document.addEventListener('DOMContentLoaded', function() {
    const TOC_CONTAINER = document.getElementById('auto-toc');
    const CONTENT_PAGES = document.querySelectorAll('.page.content-page');
    const ORG_NAME = "ORGNAME";

    let tocEntryCounter = 1;

    // 1. 全自動化頁碼與章節抓取邏輯
    CONTENT_PAGES.forEach((page, index) => {
        // index 0 是目次頁，對應 Page 01
        const pageNum = (index + 1).toString().padStart(2, '0');
        
        // --- A. 自動更新每一頁的頁尾 (Footer) ---
        const footer = page.querySelector('.page-footer');
        if (footer) {
            footer.innerText = `Page ${pageNum}｜${ORG_NAME}`;
        }

        // --- B. 自動抓取標題填充目次頁 ---
        // 排除目次頁本身 (index 0)，從 Page 02 開始抓取內容到目錄
        if (TOC_CONTAINER && index > 0) { 
            const headings = page.querySelectorAll('h1');
            headings.forEach(h1 => {
                // 移除標題前面的編號以便在目錄顯示得更簡潔專業
                let rawText = h1.innerText.replace(/^[一二三四五六七八九十]、\s*/, '');
                
                const tocRow = document.createElement('div');
                tocRow.className = 'toc-row';
                // 左側為章節編號 (01, 02...)，右側為對應到的 Page 頁碼
                tocRow.innerHTML = `
                    <span class="toc-idx">${tocEntryCounter.toString().padStart(2, '0')}</span>
                    <span class="toc-label">${rawText.trim()}</span>
                    <span class="toc-page-bubble">${pageNum}</span>
                `;
                // 點擊可滑動到指定區塊
                tocRow.onclick = function(){
                    h1.scrollIntoView({ behavior: 'smooth', block: 'start'});                    
                };
                TOC_CONTAINER.appendChild(tocRow);
                tocEntryCounter++;
            });
        }
    });

    // 2. 基礎快捷鍵保護 (防止常用的複製操作)
    window.addEventListener('keydown', function(e) {
        // 禁止 Ctrl+C (複製), Ctrl+U (原始碼), Ctrl+S (存檔)
        if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'u' || e.key === 's')) {
            e.preventDefault();
        }
    });
});