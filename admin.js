/* ==========================================================================
   La Joya — Owner Admin Panel Logic (Supabase Auth + CRUD + Image Compression)
   ========================================================================== */

(() => {
  const cfg = window.LA_JOYA_SUPABASE;
  if (!cfg || !window.supabase) {
    alert('No se pudo cargar la configuración de Supabase.');
    return;
  }

  const sb = window.supabase.createClient(cfg.url, cfg.publishableKey);

  const state = {
    user: null,
    settings: null,
    menu: [],
    activeCat: 'todos',
    search: '',
    galleryDraft: [],
    faqDraft: []
  };

  /* ---------- DOM ---------- */
  const authScreen = document.getElementById('auth-screen');
  const adminApp = document.getElementById('admin-app');
  const loginForm = document.getElementById('login-form');
  const loginEmail = document.getElementById('login-email');
  const loginPassword = document.getElementById('login-password');
  const loginSubmit = document.getElementById('login-submit');
  const authError = document.getElementById('auth-error');
  const togglePass = document.getElementById('toggle-pass');
  const logoutBtn = document.getElementById('logout-btn');
  const adminUserEmail = document.getElementById('admin-user-email');
  const toastEl = document.getElementById('admin-toast');

  const tabs = [...document.querySelectorAll('.admin-tab')];
  const panels = [...document.querySelectorAll('.tab-panel')];

  // Menu tab
  const dishListEl = document.getElementById('admin-dish-list');
  const catChips = [...document.querySelectorAll('#admin-cat-chips .chip')];
  const menuSearch = document.getElementById('admin-menu-search');
  const newDishBtn = document.getElementById('new-dish-btn');

  // Dish modal
  const editorModal = document.getElementById('dish-editor-modal');
  const editorForm = document.getElementById('dish-editor-form');
  const editorTitle = document.getElementById('editor-modal-title');
  const editorClose = document.getElementById('editor-close');
  const editorCancel = document.getElementById('editor-cancel');
  const deleteDishBtn = document.getElementById('d-delete-btn');
  const optionsRowsEl = document.getElementById('options-rows');
  const addOptionRowBtn = document.getElementById('add-option-row');
  const dishImageFile = document.getElementById('d-image-file');

  // Settings & Repeaters
  const businessForm = document.getElementById('business-form');
  const sectionsForm = document.getElementById('sections-form');
  const galleryListEl = document.getElementById('gallery-editor-list');
  const addGalleryBtn = document.getElementById('add-gallery-btn');
  const saveGalleryBtn = document.getElementById('save-gallery-btn');
  const faqListEl = document.getElementById('faq-editor-list');
  const addFaqBtn = document.getElementById('add-faq-btn');
  const saveFaqBtn = document.getElementById('save-faq-btn');
  const passwordForm = document.getElementById('password-form');

  /* ---------- Utilities ---------- */
  let toastTimer = null;
  const showToast = (msg, isError = false) => {
    toastEl.textContent = msg;
    toastEl.classList.toggle('is-error', isError);
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toastEl.hidden = true; }, 3200);
  };

  const escapeHtml = (v) =>
    String(v ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const slugify = (text) =>
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || `plato-${Date.now()}`;

  /* Client-side image compression before uploading to Supabase Storage */
  const compressImageFile = (file, maxWidth = 960, quality = 0.82) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const w = Math.round(img.width * scale);
          const h = Math.round(img.height * scale);
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          canvas.toBlob(
            (blob) => (blob ? resolve(blob) : reject(new Error('No se pudo comprimir la imagen'))),
            'image/jpeg',
            quality
          );
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

  const uploadMediaImage = async (file, folder = 'platos') => {
    const compressed = await compressImageFile(file, folder === 'sitio' ? 1280 : 900, 0.82);
    const filename = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
    const { error } = await sb.storage.from(cfg.mediaBucket).upload(filename, compressed, {
      contentType: 'image/jpeg',
      upsert: true
    });
    if (error) throw error;
    const { data } = sb.storage.from(cfg.mediaBucket).getPublicUrl(filename);
    return data.publicUrl;
  };

  /* ---------- Auth Flow ---------- */
  togglePass.addEventListener('click', () => {
    const showing = loginPassword.type === 'text';
    loginPassword.type = showing ? 'password' : 'text';
    togglePass.textContent = showing ? 'Ver' : 'Ocultar';
  });

  const verifyAdminAccess = async (user) => {
    const { data, error } = await sb
      .from('admin_users')
      .select('user_id, email, display_name')
      .eq('user_id', user.id)
      .maybeSingle();

    if (error || !data) {
      await sb.auth.signOut();
      return null;
    }
    return data;
  };

  const enterDashboard = async (user) => {
    const adminRow = await verifyAdminAccess(user);
    if (!adminRow) {
      authError.textContent = 'Esta cuenta no tiene permisos de administrador en La Joya.';
      authError.hidden = false;
      authScreen.hidden = false;
      adminApp.hidden = true;
      return;
    }

    state.user = adminRow;
    adminUserEmail.textContent = adminRow.email;
    authScreen.hidden = true;
    adminApp.hidden = false;
    await loadAllData();
  };

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    authError.hidden = true;
    loginSubmit.disabled = true;
    loginSubmit.textContent = 'Verificando...';

    try {
      const { data, error } = await sb.auth.signInWithPassword({
        email: loginEmail.value.trim(),
        password: loginPassword.value
      });
      if (error) throw error;
      await enterDashboard(data.user);
    } catch (err) {
      authError.textContent =
        err.message === 'Invalid login credentials'
          ? 'Correo o contraseña incorrectos.'
          : err.message || 'No se pudo iniciar sesión.';
      authError.hidden = false;
    } finally {
      loginSubmit.disabled = false;
      loginSubmit.textContent = 'Ingresar al panel';
    }
  });

  logoutBtn.addEventListener('click', async () => {
    await sb.auth.signOut();
    state.user = null;
    adminApp.hidden = true;
    authScreen.hidden = false;
    loginPassword.value = '';
    showToast('Sesión cerrada.');
  });

  /* ---------- Tabs ---------- */
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== tab.dataset.tab;
      });
    });
  });

  /* ---------- Load All Data ---------- */
  const loadAllData = async () => {
    const [settingsRes, menuRes] = await Promise.all([
      sb.from('site_settings').select('*').eq('id', 'main').maybeSingle(),
      sb.from('menu_items').select('*').order('category').order('sort_order').order('id')
    ]);

    if (settingsRes.error) showToast(`Error cargando configuración: ${settingsRes.error.message}`, true);
    if (menuRes.error) showToast(`Error cargando carta: ${menuRes.error.message}`, true);

    state.settings = settingsRes.data || {};
    state.menu = menuRes.data || [];
    state.galleryDraft = Array.isArray(state.settings.gallery) ? structuredClone(state.settings.gallery) : [];
    state.faqDraft = Array.isArray(state.settings.faqs) ? structuredClone(state.settings.faqs) : [];

    populateSettingsForms();
    renderAdminMenu();
    renderGalleryEditor();
    renderFaqEditor();
  };

  /* ---------- TAB 1: MENU MANAGEMENT ---------- */
  const displayPriceForRow = (item) => {
    if (Array.isArray(item.options) && item.options.length) {
      const prices = item.options.map((o) => o.price).filter((p) => typeof p === 'number' && !Number.isNaN(p));
      if (prices.length) {
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        return min === max ? `S/ ${min}` : `S/ ${min} – ${max}`;
      }
      return 'Consultar';
    }
    return item.price !== null && item.price !== undefined ? `S/ ${Number(item.price)}` : 'Consultar';
  };

  const renderAdminMenu = () => {
    const total = state.menu.length;
    const available = state.menu.filter((i) => i.visible && i.available).length;
    const soldout = state.menu.filter((i) => i.visible && !i.available).length;
    const hidden = state.menu.filter((i) => !i.visible).length;

    document.getElementById('kpi-total').textContent = String(total);
    document.getElementById('kpi-available').textContent = String(available);
    document.getElementById('kpi-soldout').textContent = String(soldout);
    document.getElementById('kpi-hidden').textContent = String(hidden);

    const q = state.search.trim().toLowerCase();
    const filtered = state.menu.filter((item) => {
      const matchCat = state.activeCat === 'todos' || item.category === state.activeCat;
      if (!matchCat) return false;
      if (!q) return true;
      return `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(q);
    });

    if (!filtered.length) {
      dishListEl.innerHTML = `<div class="form-card" style="grid-column:1/-1;text-align:center;color:var(--muted)">No se encontraron ítems en esta vista.</div>`;
      return;
    }

    dishListEl.innerHTML = filtered
      .map(
        (item) => `
      <article class="dish-row${item.visible ? '' : ' is-hidden-row'}" data-id="${escapeHtml(item.id)}">
        <div class="dish-row-top">
          <img class="dish-row-thumb" src="${escapeHtml(item.image)}" alt="" loading="lazy" />
          <div class="dish-row-info">
            <h4>${escapeHtml(item.name)}</h4>
            <div class="dish-row-meta">
              <span class="pill-cat">${escapeHtml(item.category)}</span>
              ${item.badge ? `<span>· ${escapeHtml(item.badge)}</span>` : ''}
              ${Array.isArray(item.options) && item.options.length ? `<span>· ${item.options.length} opciones</span>` : ''}
            </div>
          </div>
          <strong class="dish-row-price">${escapeHtml(displayPriceForRow(item))}</strong>
        </div>

        <div class="dish-row-actions">
          <div class="toggle-group">
            <button type="button" class="pill-toggle ${item.available ? 'is-ok' : 'is-warn'}" data-quick="available">
              ${item.available ? '✓ Disponible' : '✕ Agotado hoy'}
            </button>
            <button type="button" class="pill-toggle ${item.visible ? '' : 'is-warn'}" data-quick="visible">
              ${item.visible ? 'Visible' : 'Oculto'}
            </button>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-quick="edit">Editar</button>
        </div>
      </article>`
      )
      .join('');
  };

  catChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.activeCat = chip.dataset.cat;
      catChips.forEach((c) => c.classList.toggle('is-active', c === chip));
      renderAdminMenu();
    });
  });

  menuSearch.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderAdminMenu();
  });

  dishListEl.addEventListener('click', async (event) => {
    const btn = event.target.closest('[data-quick]');
    if (!btn) return;
    const row = btn.closest('.dish-row');
    const item = state.menu.find((m) => m.id === row.dataset.id);
    if (!item) return;

    const action = btn.dataset.quick;
    if (action === 'edit') {
      openDishEditor(item);
      return;
    }

    const patch = action === 'available' ? { available: !item.available } : { visible: !item.visible };
    btn.disabled = true;
    const { error } = await sb.from('menu_items').update(patch).eq('id', item.id);
    btn.disabled = false;

    if (error) {
      showToast(`Error: ${error.message}`, true);
      return;
    }

    Object.assign(item, patch);
    renderAdminMenu();
    showToast(
      action === 'available'
        ? `${item.name}: ${item.available ? 'marcado Disponible' : 'marcado Agotado hoy'}`
        : `${item.name}: ${item.visible ? 'visible en carta' : 'oculto de la carta'}`
    );
  });

  /* ---------- Dish Editor Modal ---------- */
  const addOptionRowUI = (opt = {}) => {
    const wrap = document.createElement('div');
    wrap.className = 'option-row-item';
    wrap.innerHTML = `
      <input type="text" data-opt="shortLabel" placeholder="Botón (ej. Personal)" value="${escapeHtml(opt.shortLabel || '')}" />
      <input type="text" data-opt="label" placeholder="Nombre completo (ej. Personal · ¼)" value="${escapeHtml(opt.label || '')}" />
      <input type="number" step="0.5" min="0" data-opt="price" placeholder="S/" value="${opt.price ?? ''}" />
      <label class="switch-label" style="font-size:12px"><input type="checkbox" data-opt="consult" ${opt.consult ? 'checked' : ''} /> <span>Consultar</span></label>
      <button type="button" class="btn btn-danger-soft btn-sm" data-remove-opt>×</button>
      <input type="text" class="option-row-includes" data-opt="includes" placeholder="Qué incluye esta opción (separado por comas, opcional)" value="${escapeHtml(Array.isArray(opt.includes) ? opt.includes.join(', ') : '')}" />
    `;
    wrap.querySelector('[data-remove-opt]').addEventListener('click', () => wrap.remove());
    optionsRowsEl.appendChild(wrap);
  };

  addOptionRowBtn.addEventListener('click', () => addOptionRowUI());

  const openDishEditor = (item = null) => {
    const isNew = !item;
    editorTitle.textContent = isNew ? 'Nuevo plato o bebida' : `Editar: ${item.name}`;
    document.getElementById('d-mode').value = isNew ? 'new' : 'edit';
    document.getElementById('d-id').value = isNew ? '' : item.id;
    document.getElementById('d-name').value = isNew ? '' : item.name;
    document.getElementById('d-category').value = isNew ? (state.activeCat === 'todos' ? 'cilindro' : state.activeCat) : item.category;
    document.getElementById('d-price').value = isNew ? '' : item.price ?? '';
    document.getElementById('d-sort_order').value = isNew ? state.menu.length + 1 : item.sort_order ?? 10;
    document.getElementById('d-badge').value = isNew ? '' : item.badge || '';
    document.getElementById('d-tag').value = isNew ? '' : item.tag || '';
    document.getElementById('d-description').value = isNew ? '' : item.description || '';
    document.getElementById('d-includes').value = isNew ? '' : (Array.isArray(item.includes) ? item.includes.join('\n') : '');
    document.getElementById('d-extras').value = isNew ? '' : (Array.isArray(item.extras) ? item.extras.join(', ') : '');
    document.getElementById('d-brands').value = isNew ? '' : (Array.isArray(item.brands) ? item.brands.join(', ') : '');
    document.getElementById('d-option_label').value = isNew ? '' : item.option_label || '';

    const imgVal = isNew ? 'assets/plato-chancho-cilindro.jpg' : item.image || 'assets/plato-chancho-cilindro.jpg';
    document.getElementById('d-image').value = imgVal;
    document.getElementById('d-img-preview').src = imgVal;

    document.getElementById('d-available').checked = isNew ? true : item.available !== false;
    document.getElementById('d-visible').checked = isNew ? true : item.visible !== false;
    document.getElementById('d-featured').checked = isNew ? false : Boolean(item.featured);

    optionsRowsEl.innerHTML = '';
    if (!isNew && Array.isArray(item.options)) {
      item.options.forEach((opt) => addOptionRowUI(opt));
    }

    deleteDishBtn.hidden = isNew;
    editorModal.showModal();
  };

  newDishBtn.addEventListener('click', () => openDishEditor(null));
  editorClose.addEventListener('click', () => editorModal.close());
  editorCancel.addEventListener('click', () => editorModal.close());

  document.getElementById('d-image').addEventListener('input', (e) => {
    if (e.target.value.trim()) document.getElementById('d-img-preview').src = e.target.value.trim();
  });

  dishImageFile.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    showToast('Optimizando y subiendo foto...');
    try {
      const publicUrl = await uploadMediaImage(file, 'platos');
      document.getElementById('d-image').value = publicUrl;
      document.getElementById('d-img-preview').src = publicUrl;
      showToast('Foto subida y lista. Pulsa Guardar cambios.');
    } catch (err) {
      showToast(`No se pudo subir la foto: ${err.message}`, true);
    } finally {
      e.target.value = '';
    }
  });

  editorForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const saveBtn = document.getElementById('d-save-btn');
    saveBtn.disabled = true;

    const isNew = document.getElementById('d-mode').value === 'new';
    const name = document.getElementById('d-name').value.trim();
    const id = isNew ? `${slugify(name)}-${Math.random().toString(36).slice(2, 5)}` : document.getElementById('d-id').value;

    const options = [...optionsRowsEl.querySelectorAll('.option-row-item')]
      .map((row) => {
        const shortLabel = row.querySelector('[data-opt="shortLabel"]').value.trim();
        const label = row.querySelector('[data-opt="label"]').value.trim() || shortLabel;
        const consult = row.querySelector('[data-opt="consult"]').checked;
        const priceRaw = row.querySelector('[data-opt="price"]').value;
        const includesRaw = row.querySelector('[data-opt="includes"]').value.trim();
        if (!shortLabel && !label) return null;
        const obj = {
          label,
          shortLabel: shortLabel || label,
          price: consult || priceRaw === '' ? null : Number(priceRaw)
        };
        if (consult) obj.consult = true;
        if (includesRaw) obj.includes = includesRaw.split(',').map((s) => s.trim()).filter(Boolean);
        return obj;
      })
      .filter(Boolean);

    const includes = document
      .getElementById('d-includes')
      .value.split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const extras = document
      .getElementById('d-extras')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const brands = document
      .getElementById('d-brands')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const existing = state.menu.find((m) => m.id === id);
    const priceVal = document.getElementById('d-price').value;

    const payload = {
      id,
      name,
      category: document.getElementById('d-category').value,
      price: priceVal === '' ? null : Number(priceVal),
      sort_order: Number(document.getElementById('d-sort_order').value) || 10,
      badge: document.getElementById('d-badge').value.trim() || null,
      tag: document.getElementById('d-tag').value.trim() || null,
      description: document.getElementById('d-description').value.trim(),
      image: document.getElementById('d-image').value.trim(),
      available: document.getElementById('d-available').checked,
      visible: document.getElementById('d-visible').checked,
      featured: document.getElementById('d-featured').checked,
      includes,
      extras,
      brands,
      brand_images: existing?.brand_images || [],
      option_label: document.getElementById('d-option_label').value.trim() || null,
      options
    };

    try {
      const { error } = isNew
        ? await sb.from('menu_items').insert(payload)
        : await sb.from('menu_items').update(payload).eq('id', id);

      if (error) throw error;
      editorModal.close();
      await loadAllData();
      showToast(isNew ? `✓ "${name}" agregado a la carta.` : `✓ "${name}" actualizado en vivo.`);
    } catch (err) {
      showToast(`Error al guardar: ${err.message}`, true);
    } finally {
      saveBtn.disabled = false;
    }
  });

  deleteDishBtn.addEventListener('click', async () => {
    const id = document.getElementById('d-id').value;
    const name = document.getElementById('d-name').value;
    if (!id || !window.confirm(`¿Eliminar "${name}" permanentemente de la carta?`)) return;

    const { error } = await sb.from('menu_items').delete().eq('id', id);
    if (error) {
      showToast(`Error al eliminar: ${error.message}`, true);
      return;
    }
    editorModal.close();
    await loadAllData();
    showToast(`"${name}" eliminado.`);
  });

  /* ---------- TAB 2 & 3: SITE SETTINGS ---------- */
  const SETTINGS_FIELDS = [
    'restaurant_name', 'tagline', 'whatsapp_number', 'phone_display',
    'instagram_handle', 'instagram_url', 'tiktok_handle', 'tiktok_url',
    'hours_short', 'hours_full', 'hours_note', 'address_line', 'city_line',
    'maps_url', 'maps_embed_url', 'menu_disclaimer',
    'hero_title_top', 'hero_title_em', 'hero_lede', 'hero_image',
    'craft_eyebrow', 'craft_title_top', 'craft_title_em', 'craft_lead', 'craft_body', 'craft_image',
    'catering_title_top', 'catering_title_em', 'catering_desc'
  ];

  const populateSettingsForms = () => {
    const s = state.settings || {};
    SETTINGS_FIELDS.forEach((key) => {
      const el = document.getElementById(`s-${key}`);
      if (el && s[key] !== undefined && s[key] !== null) el.value = s[key];
    });
    if (s.hero_image) document.getElementById('preview-hero_image').src = s.hero_image;
    if (s.craft_image) document.getElementById('preview-craft_image').src = s.craft_image;
    const marqueeEl = document.getElementById('s-marquee_items');
    if (marqueeEl && Array.isArray(s.marquee_items)) {
      marqueeEl.value = s.marquee_items.join('\n');
    }
  };

  document.querySelectorAll('[data-upload-target]').forEach((fileInput) => {
    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      showToast('Optimizando y subiendo foto...');
      try {
        const url = await uploadMediaImage(file, 'sitio');
        document.getElementById(fileInput.dataset.uploadTarget).value = url;
        document.getElementById(fileInput.dataset.previewTarget).src = url;
        showToast('Foto lista. Pulsa Guardar para publicar.');
      } catch (err) {
        showToast(`Error al subir foto: ${err.message}`, true);
      } finally {
        e.target.value = '';
      }
    });
  });

  const saveSettingsPatch = async (patch, successMsg) => {
    const { error } = await sb.from('site_settings').update(patch).eq('id', 'main');
    if (error) {
      showToast(`Error al guardar: ${error.message}`, true);
      return;
    }
    Object.assign(state.settings, patch);
    showToast(successMsg);
  };

  businessForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const keys = [
      'restaurant_name', 'tagline', 'whatsapp_number', 'phone_display',
      'instagram_handle', 'instagram_url', 'tiktok_handle', 'tiktok_url',
      'hours_short', 'hours_full', 'hours_note', 'address_line', 'city_line',
      'maps_url', 'maps_embed_url', 'menu_disclaimer'
    ];
    const patch = {};
    keys.forEach((k) => { patch[k] = document.getElementById(`s-${k}`).value.trim(); });
    await saveSettingsPatch(patch, '✓ Datos del negocio actualizados en vivo.');
  });

  sectionsForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const keys = [
      'hero_title_top', 'hero_title_em', 'hero_lede', 'hero_image',
      'craft_eyebrow', 'craft_title_top', 'craft_title_em', 'craft_lead', 'craft_body', 'craft_image',
      'catering_title_top', 'catering_title_em', 'catering_desc'
    ];
    const patch = {};
    keys.forEach((k) => { patch[k] = document.getElementById(`s-${k}`).value.trim(); });
    patch.marquee_items = document
      .getElementById('s-marquee_items')
      .value.split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    await saveSettingsPatch(patch, '✓ Portada y textos publicados en vivo.');
  });

  /* ---------- TAB 4: GALLERY & FAQS ---------- */
  const renderGalleryEditor = () => {
    galleryListEl.innerHTML = state.galleryDraft
      .map(
        (g, idx) => `
      <div class="repeater-item" data-g-idx="${idx}">
        <div class="repeater-head">
          <strong>Foto #${idx + 1}</strong>
          <button type="button" class="btn btn-danger-soft btn-sm" data-g-del="${idx}">Eliminar</button>
        </div>
        <div class="image-upload-row">
          <img class="img-preview" src="${escapeHtml(g.src || 'assets/comedor.jpg')}" alt="" />
          <div class="upload-controls">
            <input type="text" data-g-field="src" value="${escapeHtml(g.src || '')}" placeholder="Ruta o URL de imagen" />
            <label class="btn btn-ghost btn-sm upload-btn">
              <span>Subir foto</span>
              <input type="file" accept="image/*" data-g-upload="${idx}" hidden />
            </label>
          </div>
        </div>
        <div class="form-grid">
          <div class="field"><label>Etiqueta</label><input type="text" data-g-field="tag" value="${escapeHtml(g.tag || '')}" /></div>
          <div class="field">
            <label>Tamaño en grilla</label>
            <select data-g-field="layout">
              <option value="normal" ${g.layout === 'normal' ? 'selected' : ''}>Normal</option>
              <option value="wide" ${g.layout === 'wide' ? 'selected' : ''}>Ancha (destacada)</option>
              <option value="tall" ${g.layout === 'tall' ? 'selected' : ''}>Vertical</option>
            </select>
          </div>
          <div class="field"><label>Título visible</label><input type="text" data-g-field="title" value="${escapeHtml(g.title || '')}" /></div>
          <div class="field"><label>Pie de foto (al ampliar)</label><input type="text" data-g-field="caption" value="${escapeHtml(g.caption || '')}" /></div>
        </div>
      </div>`
      )
      .join('');
  };

  galleryListEl.addEventListener('input', (e) => {
    const field = e.target.dataset.gField;
    if (!field) return;
    const idx = Number(e.target.closest('.repeater-item').dataset.gIdx);
    state.galleryDraft[idx][field] = e.target.value;
    if (field === 'src') {
      const img = e.target.closest('.repeater-item').querySelector('.img-preview');
      if (img) img.src = e.target.value;
    }
  });

  galleryListEl.addEventListener('change', async (e) => {
    if (e.target.dataset.gUpload === undefined) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const idx = Number(e.target.dataset.gUpload);
    showToast('Optimizando y subiendo foto...');
    try {
      const url = await uploadMediaImage(file, 'galeria');
      state.galleryDraft[idx].src = url;
      renderGalleryEditor();
      showToast('Foto subida. Pulsa Guardar galería.');
    } catch (err) {
      showToast(`Error al subir: ${err.message}`, true);
    }
  });

  galleryListEl.addEventListener('click', (e) => {
    if (e.target.dataset.gDel === undefined) return;
    state.galleryDraft.splice(Number(e.target.dataset.gDel), 1);
    renderGalleryEditor();
  });

  addGalleryBtn.addEventListener('click', () => {
    state.galleryDraft.push({ src: 'assets/comedor.jpg', tag: 'LA JOYA', title: 'Nuevo momento', caption: 'La Joya · Sunampe', layout: 'normal' });
    renderGalleryEditor();
  });

  saveGalleryBtn.addEventListener('click', async () => {
    await saveSettingsPatch({ gallery: state.galleryDraft }, '✓ Galería actualizada en vivo.');
  });

  const renderFaqEditor = () => {
    faqListEl.innerHTML = state.faqDraft
      .map(
        (f, idx) => `
      <div class="repeater-item" data-f-idx="${idx}">
        <div class="repeater-head">
          <strong>Pregunta #${idx + 1}</strong>
          <button type="button" class="btn btn-danger-soft btn-sm" data-f-del="${idx}">Eliminar</button>
        </div>
        <div class="field"><label>Pregunta</label><input type="text" data-f-field="q" value="${escapeHtml(f.q || '')}" /></div>
        <div class="field"><label>Respuesta</label><textarea rows="2" data-f-field="a">${escapeHtml(f.a || '')}</textarea></div>
      </div>`
      )
      .join('');
  };

  faqListEl.addEventListener('input', (e) => {
    const field = e.target.dataset.fField;
    if (!field) return;
    const idx = Number(e.target.closest('.repeater-item').dataset.fIdx);
    state.faqDraft[idx][field] = e.target.value;
  });

  faqListEl.addEventListener('click', (e) => {
    if (e.target.dataset.fDel === undefined) return;
    state.faqDraft.splice(Number(e.target.dataset.fDel), 1);
    renderFaqEditor();
  });

  addFaqBtn.addEventListener('click', () => {
    state.faqDraft.push({ q: '¿Nueva pregunta?', a: 'Escribe aquí la respuesta.' });
    renderFaqEditor();
  });

  saveFaqBtn.addEventListener('click', async () => {
    await saveSettingsPatch({ faqs: state.faqDraft }, '✓ Preguntas frecuentes actualizadas en vivo.');
  });

  /* ---------- TAB 5: PASSWORD UPDATE ---------- */
  passwordForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const p1 = document.getElementById('new-pass').value;
    const p2 = document.getElementById('confirm-pass').value;
    if (p1 !== p2) {
      showToast('Las contraseñas no coinciden.', true);
      return;
    }
    const { error } = await sb.auth.updateUser({ password: p1 });
    if (error) {
      showToast(`No se pudo cambiar: ${error.message}`, true);
      return;
    }
    passwordForm.reset();
    showToast('✓ Contraseña actualizada correctamente.');
  });

  /* ---------- Bootstrap Session ---------- */
  sb.auth.getSession().then(({ data }) => {
    if (data?.session?.user) {
      enterDashboard(data.session.user);
    }
  });
})();
