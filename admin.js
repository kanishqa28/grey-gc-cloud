document.addEventListener('DOMContentLoaded', () => {

    // Helper: Safely update text content or HTML
    const updateHTML = (id, html) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = html;
    };
    
    const updateText = (id, text, defaultText) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text ? text : defaultText;
    };

    const toggleVisibility = (id, isVisible) => {
        const el = document.getElementById(id);
        if (el) el.style.display = isVisible ? '' : 'none';
    };

    // --- 1. Basic Info Sync ---
    const headline = document.getElementById('headline');
    headline.addEventListener('input', (e) => {
        updateText('prevTitle', e.target.value, 'Headline Preview Here');
    });

    const subheadline = document.getElementById('subheadline');
    subheadline.addEventListener('input', (e) => {
        updateText('prevSubTitle', e.target.value, 'Subheadline Preview Here');
    });

    const summary = document.getElementById('summary');
    summary.addEventListener('input', (e) => {
        updateText('prevSummary', e.target.value, 'Short preview of the article summary...');
    });

    // --- 2. Content Sync ---
    const content = document.getElementById('content');
    content.addEventListener('input', (e) => {
        // Simple line break replacement for rich-text illusion
        const formatted = e.target.value.replace(/\n/g, '<br/>');
        updateHTML('prevContent', formatted || 'Write your full article here to see it live...');
    });

    // --- 3. Media Sync ---
    const featuredImg = document.getElementById('featuredImg');
    const prevImage = document.getElementById('prevImage');
    featuredImg.addEventListener('input', (e) => {
        if(prevImage) prevImage.src = e.target.value || 'assets/images/rocket.png';
    });

    const imgCaption = document.getElementById('imgCaption');
    imgCaption.addEventListener('input', (e) => {
        updateText('prevCaption', e.target.value, 'Image Caption Here');
    });

    // --- 4. Category & Tags Sync ---
    const category = document.getElementById('category');
    category.addEventListener('change', (e) => {
        const catText = e.target.options[e.target.selectedIndex].text;
        // Strip out the emoji for the clean structural preview
        const formattedCat = catText.replace(/[^A-Za-z ]/g, '').trim().toUpperCase();
        updateText('prevCategory', formattedCat);
    });

    const tags = document.getElementById('tags');
    tags.addEventListener('input', (e) => {
        const tagArray = e.target.value.split(',').map(t => t.trim()).filter(t => t);
        const tagsHtml = tagArray.length > 0 
            ? tagArray.map(t => `<span class="badge-tag">${t}</span>`).join('') 
            : `<span class="badge-tag">No Tags</span>`;
        updateHTML('prevTagsContainer', tagsHtml);
    });

    // --- 5. Highlight Controls ---
    const chkBreaking = document.getElementById('chkBreaking');
    chkBreaking.addEventListener('change', (e) => {
        toggleVisibility('prevBadge', e.target.checked);
    });

    // --- 6. Publish Settings Sync (Location mostly) ---
    const locCity = document.getElementById('locCity');
    const locState = document.getElementById('locState');
    const updateLocation = () => {
        const city = locCity.value.trim();
        const state = locState.value.trim();
        const locationText = [city, state].filter(Boolean).join(', ');
        updateHTML('prevLocation', `<i class="fa-solid fa-location-dot"></i> ${locationText || 'No Location'}`);
    };
    locCity.addEventListener('input', updateLocation);
    locState.addEventListener('input', updateLocation);

    // --- 7. SEO Sync ---
    const slug = document.getElementById('slug');
    slug.addEventListener('input', (e) => {
        const val = e.target.value.trim().toLowerCase().replace(/\s+/g, '-');
        updateText('preview-url-slug', val ? `/news/${val}` : '/news/article-url');
    });

    // Quick character counters for SEO
    const metaTitle = document.getElementById('metaTitle');
    metaTitle.addEventListener('input', (e) => {
        e.target.nextElementSibling.textContent = `${e.target.value.length} / 60`;
    });
    
    const metaDesc = document.getElementById('metaDesc');
    metaDesc.addEventListener('input', (e) => {
        e.target.nextElementSibling.textContent = `${e.target.value.length} / 160`;
    });

    // --- 8. Engagement Option Sync ---
    const toggleComments = document.getElementById('toggleComments');
    toggleComments.addEventListener('change', (e) => {
        toggleVisibility('prevCommentsBtn', e.target.checked);
    });

    const toggleSharing = document.getElementById('toggleSharing');
    toggleSharing.addEventListener('change', (e) => {
        toggleVisibility('prevShareContainer', e.target.checked || toggleComments.checked); 
        // Share container holds both share & comments buttons originally, so we just hide the share sub-button if false
        const shareBtn = document.querySelector('#prevShareContainer .btn-outline:first-child');
        if(shareBtn) shareBtn.style.display = e.target.checked ? '' : 'none';
        
    });

    const toggleReadTime = document.getElementById('toggleReadTime');
    toggleReadTime.addEventListener('change', (e) => {
        toggleVisibility('prevReadTime', e.target.checked);
    });

    // --- Form Submit Intercept (MVP Behavior) ---
    const form = document.getElementById('newsForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Mock payload structure that you would send to Node/Express/MongoDB
        const payload = {
            headline: headline.value,
            subheadline: subheadline.value,
            summary: summary.value,
            content: content.value,
            media: {
                featuredImage: featuredImg.value,
                imageCaption: imgCaption.value
            },
            meta: {
                category: category.value,
                tags: tags.value.split(','),
                location: { city: locCity.value, state: locState.value },
                highlights: { breaking: chkBreaking.checked }
            },
            seo: {
                slug: slug.value,
                metaTitle: metaTitle.value,
                metaDesc: metaDesc.value
            }
        };

        console.log("Publishing Article to Database:", payload);
        alert(`SUCCESS! Article "${headline.value || 'Untitled'}" published to console. Make sure to check Developer Tools!`);
    });

});
