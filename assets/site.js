for (const b of document.querySelectorAll('[data-copy]')) {
    const label = b.textContent
    b.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(b.dataset.copy)
            b.textContent = 'نُسخ البريد'
        } catch {
            b.textContent = 'تعذّر النسخ، فانسخه من الأعلى'
        }
        setTimeout(() => { b.textContent = label }, 2200)
    })
}
