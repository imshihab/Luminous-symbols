const icons = [
    "add_photo_alternate",
    "arrow_back_ios_new",
    "arrow_circle_down",
    "arrow_back_ios",
    "account_circle",
    "arrow_forward",
    "auto_stories",
    "aspect_ratio",
    "arrow_upward",
    "attach_file",
    "arrow_split",
    "arrow_right",
    "assignment",
    "arrow_back",
    "agent_mode",
    "add_circle",
    "add_image",
    "article",
    "add_2",
    "add",
    "beach_access",
    "bug_report",
    "book_5",
    "brush",
    "collapse_content",
    "calendar_month",
    "chevron_right",
    "content_copy",
    "chevron_left",
    "check_circle",
    "code_blocks",
    "close_small",
    "chat_bubble",
    "celebration",
    "chat_spark",
    "crop_16_9",
    "crop_9_16",
    "contract",
    "code_off",
    "circle",
    "canvas",
    "cancel",
    "close",
    "check",
    "crop",
    "copy",
    "code",
    "chat",
    "call",
    "drive_spreadsheet",
    "do_not_disturb_on",
    "deep_research",
    "dynamic_view",
    "docs_add_on",
    "directions",
    "delete",
    "drive",
    "draw",
    "docs",
    "expand_content",
    "edit_rectangle",
    "edit_fix_auto",
    "expand_more",
    "expand_less",
    "edit_square",
    "event_note",
    "extension",
    "encrypted",
    "explore",
    "error",
    "edit",
    "format_list_bulleted",
    "folder_open",
    "fitbit_move",
    "family_star",
    "forward_10",
    "fullscreen",
    "function",
    "features",
    "favorite",
    "folder",
    "flag",
    "gemini_chat_temp",
    "guided_learning",
    "google_labs",
    "gemini_live",
    "gemini_chat",
    "gen_media",
    "gem_spark",
    "graph_5",
    "gesture",
    "google",
    "group",
    "gmail",
    "gems",
    "hide_image",
    "history",
    "help",
    "image_create",
    "insert_text",
    "ios_share",
    "image",
    "info",
    "keyboard_arrow_right",
    "keyboard_arrow_down",
    "keyboard_arrow_up",
    "keyboard_hide",
    "keyboard_alt",
    "keyboard",
    "lens_camera",
    "live_help",
    "library",
    "link_2",
    "lock",
    "movie_filter_auto",
    "my_location",
    "music_note",
    "more_horiz",
    "more_vert",
    "menu_book",
    "mic_off",
    "music",
    "movie",
    "menu",
    "maps",
    "mic",
    "map",
    "note_stack_add",
    "notebook_lm",
    "note_stack",
    "notebook",
    "notes",
    "open_in_new",
    "personal_recommendations",
    "prompt_suggestion",
    "progress_activity",
    "psychology_alt",
    "potted_plant",
    "photo_prints",
    "photo_camera",
    "person_alert",
    "pause_circle",
    "privacy_tip",
    "play_circle",
    "play_arrow",
    "pen_spark",
    "page_info",
    "push_pin",
    "podcasts",
    "public",
    "photos",
    "person",
    "photo",
    "pause",
    "plus",
    "quiz",
    "replay_10",
    "refresh",
    "repeat",
    "rule",
    "redo",
    "side_nav_collapse",
    "side_nav_expand",
    "search_activity",
    "summarize_auto",
    "sports_cricket",
    "spark_outline",
    "schedule_auto",
    "stop_circle",
    "speed_0_75",
    "speed_1_25",
    "short_text",
    "send_spark",
    "subtitles",
    "star_half",
    "side_nav",
    "settings",
    "schedule",
    "share_2",
    "share_1",
    "search",
    "spoke",
    "spark",
    "sync",
    "stop",
    "star",
    "sort",
    "send",
    "sms",
    "travel_explore",
    "toggle_off",
    "thumb_down",
    "today_alt",
    "timeline",
    "thumb_up",
    "trophy",
    "today",
    "tune",
    "tts",
    "unfold_less",
    "upload",
    "unpin",
    "undo",
    "visual_layout",
    "volume_off",
    "volume_up",
    "videocam",
    "web_traffic",
    "wifi_off",
    "work",
    "home",
    "alternate_email",
    "arrow_circle_up",
    "arrow_downward_alt",
    "arrow_forward_ios",
    "auto_awesome_motion",
    "autorenew",
    "book_4",
    "book_ribbon",
    "broken_image",
    "casino",
    "check_box",
    "check_box_outline_blank",
    "check_small",
    "chess_pawn",
    "chevron_forward",
    "content_paste_search",
    "design_services",
    "diamond_shine",
    "dictionary",
    "diversity_3",
    "explicit",
    "eyeglasses",
    "fact_check",
    "file_map_stack",
    "file_present",
    "files",
    "flash_off",
    "flash_on",
    "fullscreen_exit",
    "grocery",
    "headset_mic",
    "heart_check",
    "hourglass",
    "image_not_supported",
    "ink_pen",
    "language",
    "mail",
    "movie_off",
    "navigation",
    "no_accounts",
    "note",
    "nutrition",
    "pest_control",
    "pool",
    "present_to_all",
    "priority_high",
    "query_stats",
    "quick_phrases",
    "radio_button_checked",
    "radio_button_unchecked",
    "receipt",
    "restart_alt",
    "select_window",
    "solar_power",
    "speed_0_5x",
    "speed_1_5x",
    "speed_1_75",
    "speed_2x",
    "sports_tennis",
    "stylus_note",
    "subtitles_off",
    "switch_account",
    "switch_camera",
    "task_alt",
    "text_select_start",
    "toggle_on",
    "trip",
    "voice_selection",
    "wallet",
    "work_off"
];

// DOM Elements
const familyInput = document.getElementById('family');
const iconInput = document.getElementById('icon');
const renderSizeInput = document.getElementById('renderSize');
const wghtInput = document.getElementById('wght');
const opszInput = document.getElementById('opsz');

const previewImage = document.getElementById('previewImage');
const urlBox = document.getElementById('urlBox');
const toast = document.getElementById('toast');
const iconGrid = document.getElementById('iconGrid');

const wghtValue = document.getElementById('wghtValue');
const opszValue = document.getElementById('opszValue');
const ICON_COUNT = document.getElementById('ICON_COUNT')

let lastRenderedFamily = '';

// Initialize UI
function init() {
    ICON_COUNT.innerText = icons.length;
    renderIconGrid();
    attachListeners();
    updatePreview();
}

function renderIconGrid(filterText = "") {
    const currentIcon = iconInput.value.trim().toLowerCase();
    const family = encodeURIComponent(familyInput.value.trim() || 'Luminous Symbols').replace(/%20/g, '+');
    const query = filterText.trim().toLowerCase();

    // Filter the icons list based on search query
    const filteredIcons = icons.filter(icon => icon.toLowerCase().includes(query));

    iconGrid.innerHTML = filteredIcons.map((icon, index) => {
        const encodedIcon = encodeURIComponent(icon);
        // Use static defaults for grid thumbnails so they load quickly
        const thumbUrl = `https://fonts.gstatic.com/render/v1/${family}/28px/${encodedIcon}.svg?var=wght,opsz@400,48`;

        return `
        <button class="icon-btn ${icon === currentIcon ? 'active' : ''}" onclick="selectIconFromGrid('${icon}')" id="btn-${icon}">
          <img src="${thumbUrl}" alt="${icon}" class="grid-icon-img" loading="lazy" onerror="this.style.opacity='0.1'" />
          <span class="icon-name">${icon.replace(/_/g, ' ')}</span>
        </button>
        `;
    }).join('');
}

function updateGridActiveState() {
    const currentIcon = iconInput.value.trim().toLowerCase();
    document.querySelectorAll('.icon-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.getElementById(`btn-${currentIcon}`);
    if (activeBtn) activeBtn.classList.add('active');
}

function selectIconFromGrid(iconName) {
    iconInput.value = iconName;
    updatePreview();
}

let iconDebounceTimeout;

let configDebounceTimeout;

function attachListeners() {
    const inputs = [familyInput, renderSizeInput, wghtInput, opszInput];
    inputs.forEach(el => {
        el.addEventListener('input', () => {
            updateLabels(); // Update UI numbers instantly
            clearTimeout(configDebounceTimeout);
            configDebounceTimeout = setTimeout(() => {
                updatePreview();
            }, 300);
        });
    });

    iconInput.addEventListener('input', () => {
        clearTimeout(iconDebounceTimeout);
        iconDebounceTimeout = setTimeout(() => {
            updatePreview();
            renderIconGrid();
        }, 300);
    });

    // Icon library search listeners
    const iconSearchInput = document.getElementById('iconSearchInput');
    let searchDebounceTimeout;

    if (iconSearchInput) {
        // Dynamic instant filtering on typing
        iconSearchInput.addEventListener('input', () => {
            clearTimeout(searchDebounceTimeout);
            searchDebounceTimeout = setTimeout(() => {
                const query = iconSearchInput.value;
                renderIconGrid(query);
            }, 300);
        });

        // Full glowing scanner visor animation on Enter key
        iconSearchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                triggerGridScan();
            }
        });
    }
}

let searchScanTimeout;
function triggerGridScan() {
    const gridWrapper = document.querySelector('.grid-wrapper');
    const searchInput = document.getElementById('iconSearchInput');
    if (!gridWrapper || !searchInput) return;

    const query = searchInput.value;

    // Reset animation
    gridWrapper.classList.remove('scanning');
    void gridWrapper.offsetWidth; // Force reflow

    // Trigger scanner line and glitch animations
    gridWrapper.classList.add('scanning');

    // Stagger render grid update halfway through the animation (at 400ms)
    setTimeout(() => {
        renderIconGrid(query);
    }, 400);

    // Clear scanner state class after animation finishes (at 1000ms)
    clearTimeout(searchScanTimeout);
    searchScanTimeout = setTimeout(() => {
        gridWrapper.classList.remove('scanning');
    }, 1000);
}

function toggleSearchBox() {
    const header = document.querySelector('.icon-library-header');
    const container = document.getElementById('searchContainer');
    const toggleIcon = document.getElementById('searchToggleIcon');
    const searchInput = document.getElementById('iconSearchInput');
    const searchBtn = document.getElementById('searchToggleBtn');

    if (!header || !container || !toggleIcon || !searchInput) return;

    const isActive = container.classList.contains('active');

    if (isActive) {
        // Collapse search
        container.classList.remove('active');
        header.classList.remove('search-active');
        toggleIcon.textContent = 'search';
        searchInput.value = '';
        renderIconGrid(); // Reset grid
        searchBtn.style.background = '';
        searchBtn.style.color = '';
    } else {
        // Expand search
        container.classList.add('active');
        header.classList.add('search-active');
        toggleIcon.textContent = 'close';
        searchInput.focus();
        searchBtn.style.background = 'var(--primary-light)';
        searchBtn.style.color = 'var(--primary)';
    }
}

function clearSearchInput(event) {
    if (event) event.stopPropagation();
    const searchInput = document.getElementById('iconSearchInput');
    if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
        renderIconGrid();
    }
}

function updateLabels() {
    wghtValue.textContent = wghtInput.value;
    opszValue.textContent = opszInput.value;
}

function generateUrl(custom = {}) {
    const family = encodeURIComponent(familyInput.value.trim() || 'Luminous Symbols').replace(/%20/g, '+');
    const icon = encodeURIComponent(iconInput.value.trim() || 'favorite');
    const renderSize = renderSizeInput.value;

    const wght = custom.wght ?? wghtInput.value;
    const opsz = custom.opsz ?? opszInput.value;

    return `https://fonts.gstatic.com/render/v1/${family}/${renderSize}px/${icon}.svg?var=wght,opsz@${wght},${opsz}`;
    // return `https://fonts.gstatic.com/render/v1/${family}/${renderSize}px/${icon}.svg?var=FILL,wght,GRAD,opsz@${fill},${wght},0,${opsz}`;
}

function updatePreview() {
    updateLabels();

    const currentFamily = familyInput.value.trim();
    if (currentFamily !== lastRenderedFamily) {
        renderIconGrid();
        lastRenderedFamily = currentFamily;
    } else {
        updateGridActiveState();
    }

    const url = generateUrl();

    urlBox.textContent = url;

    // Handle loading/errors nicely
    previewImage.style.opacity = '0.5';

    previewImage.onload = () => {
        previewImage.style.opacity = '1';
    };

    previewImage.onerror = () => {
        showToast("Icon not found in this font family.", true);
        previewImage.style.opacity = '0.1';
    };

    previewImage.src = url;

    // Update local font preview
    const localFontPreview = document.getElementById('localFontPreview');
    const fontUnsupportedMsg = document.getElementById('fontUnsupportedMsg');
    if (localFontPreview) {
        const currentIcon = iconInput.value.trim().toLowerCase();
        localFontPreview.textContent = currentIcon;
        localFontPreview.style.fontWeight = wghtInput.value;
        localFontPreview.style.fontVariationSettings = `"wght" ${wghtInput.value}, "opsz" ${opszInput.value}`;

        setTimeout(() => {
            if (currentIcon.length > 1 && localFontPreview.offsetWidth > 160) {
                if (fontUnsupportedMsg) fontUnsupportedMsg.style.display = 'block';
                localFontPreview.style.opacity = '0.3';
            } else {
                if (fontUnsupportedMsg) fontUnsupportedMsg.style.display = 'none';
                localFontPreview.style.opacity = '1';
            }
        }, 60);
    }
}

function switchGuideTab(tabId) {
    document.querySelectorAll('.guide-content').forEach(el => {
        el.style.display = 'none';
    });
    const targetContent = document.getElementById(`guide-${tabId}`);
    if (targetContent) targetContent.style.display = 'block';

    document.querySelectorAll('.guide-tab').forEach(el => {
        el.classList.remove('active');
    });

    // Find clicked tab button
    if (window.event && window.event.currentTarget) {
        window.event.currentTarget.classList.add('active');
    } else {
        const btn = Array.from(document.querySelectorAll('.guide-tab')).find(b => b.getAttribute('onclick').includes(tabId));
        if (btn) btn.classList.add('active');
    }
}

async function copyCodeText(button) {
    const editor = button.closest('.code-editor');
    const code = editor.querySelector('code');
    const text = code.innerText;
    try {
        await navigator.clipboard.writeText(text);
        const originalText = button.innerHTML;
        button.innerHTML = `<span class="luminous-symbols btn-icon">check</span> Copied!`;
        button.style.borderColor = "#10B981";
        button.style.color = "#10B981";
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.borderColor = "";
            button.style.color = "";
        }, 2000);
    } catch (err) {
        showToast("Failed to copy code.", true);
    }
}

function showToast(message, isError = false) {
    toast.textContent = message;
    toast.className = `status-toast show ${isError ? 'error' : ''}`;
    setTimeout(() => {
        toast.className = 'status-toast';
    }, 3000);
}

async function copyUrl() {
    const url = generateUrl();
    try {
        await navigator.clipboard.writeText(url);
        showToast("URL copied to clipboard!");
    } catch (err) {
        // Fallback for older browsers
        const tempInput = document.createElement("input");
        tempInput.value = url;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast("URL copied to clipboard!");
    }
}

function openNewTab() {
    window.open(generateUrl(), '_blank');
}

// Run on startup
init();
