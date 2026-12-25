// Data Store for Modules Notes
        const modulesData = [
            {
                id: "mod1",
                num: "01",
                title: "Intro & HTML Integration",
                desc: "Definition of CSS, Web Stack breakdown, and 3 inclusion methods.",
                notes: `
                    <h3 class="text-xl font-bold text-slate-900 mb-3">Module 1: Introduction to CSS & HTML Integration</h3>
                    <p class="text-sm text-slate-600 mb-4">CSS (Cascading Style Sheets) controls visual appearance, layout, typography, and color schemes. It strictly separates site presentation from HTML structural markup.</p>
                    
                    <div class="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-6 text-xs font-mono">
                        <span class="code-selector">selector</span> {<br>
                        &nbsp;&nbsp;<span class="code-prop">property</span>: <span class="code-val">value</span>;<br>
                        }
                    </div>

                    <h4 class="font-bold text-slate-800 text-sm mb-2">3 Inclusion Methods:</h4>
                    <ul class="list-disc list-inside text-xs text-slate-600 space-y-2 mb-4">
                        <li><strong>External (Best Practice):</strong> Linked via <code class="bg-slate-100 p-1 rounded">&lt;link rel="stylesheet" href="style.css"&gt;</code> inside HTML head.</li>
                        <li><strong>Internal:</strong> Placed inside a <code class="bg-slate-100 p-1 rounded">&lt;style&gt;</code> element inside HTML head.</li>
                        <li><strong>Inline:</strong> Defined directly on elements with <code class="bg-slate-100 p-1 rounded">style="..."</code> (Avoid in production).</li>
                    </ul>
                `
            },
            {
                id: "mod2",
                num: "02",
                title: "Selectors & Specificity",
                desc: "Element, class, ID selectors and cascade weight rules.",
                notes: `
                    <h3 class="text-xl font-bold text-slate-900 mb-3">Module 2: Selectors & Specificity Rules</h3>
                    <p class="text-sm text-slate-600 mb-4">Selectors target specific HTML tags. When conflicting rules target the same element, the rule with higher specificity weight wins.</p>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs mb-6">
                        <div class="p-3 bg-slate-50 rounded border border-slate-200">
                            <span class="font-bold text-brand-600 block">Element Tag</span>
                            <code>p { color: red; }</code>
                            <span class="block text-[10px] text-slate-400 mt-1">Weight: 0001</span>
                        </div>
                        <div class="p-3 bg-slate-50 rounded border border-slate-200">
                            <span class="font-bold text-brand-600 block">Class Selector (.)</span>
                            <code>.card { color: blue; }</code>
                            <span class="block text-[10px] text-slate-400 mt-1">Weight: 0010</span>
                        </div>
                        <div class="p-3 bg-slate-50 rounded border border-slate-200">
                            <span class="font-bold text-brand-600 block">ID Selector (#)</span>
                            <code>#header { background: #000; }</code>
                            <span class="block text-[10px] text-slate-400 mt-1">Weight: 0100</span>
                        </div>
                    </div>
                `
            },
            {
                id: "mod3",
                num: "03",
                title: "Colors, Typography & Units",
                desc: "HEX, RGBA, px vs relative rem/em units.",
                notes: `
                    <h3 class="text-xl font-bold text-slate-900 mb-3">Module 3: Colors, Typography & Units</h3>
                    <p class="text-sm text-slate-600 mb-4">Responsive typography relies on scalable relative units rather than fixed pixel dimensions.</p>
                    <ul class="list-disc list-inside text-xs text-slate-600 space-y-2 mb-4">
                        <li><strong>px (Pixels):</strong> Fixed size, non-scalable.</li>
                        <li><strong>rem:</strong> Relative to root <code class="bg-slate-100 p-1 rounded">&lt;html&gt;</code> font size (1rem = 16px by default). Recommended for scalable design!</li>
                        <li><strong>%:</strong> Percentage relative to parent container width.</li>
                    </ul>
                `
            },
            {
                id: "mod4",
                num: "04",
                title: "The CSS Box Model",
                desc: "Content, Padding, Border, Margin and global box-sizing.",
                notes: `
                    <h3 class="text-xl font-bold text-slate-900 mb-3">Module 4: The CSS Box Model</h3>
                    <p class="text-sm text-slate-600 mb-4">Every rendered HTML element forms a rectangular box composed of Content, Padding, Border, and Margin.</p>
                    <div class="p-4 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 mb-4">
                        <strong>Pro-Tip:</strong> Always apply global box-sizing reset at top of CSS stylesheet:<br>
                        <code class="font-bold">* { box-sizing: border-box; margin: 0; padding: 0; }</code>
                    </div>
                `
            },
            {
                id: "mod5",
                num: "05",
                title: "Display & Positioning",
                desc: "Block vs inline modes; absolute, relative, sticky positioning.",
                notes: `
                    <h3 class="text-xl font-bold text-slate-900 mb-3">Module 5: Display Modes & Positioning</h3>
                    <p class="text-sm text-slate-600 mb-4">The <code class="bg-slate-100 p-1 rounded">display</code> property determines element layout flow, while <code class="bg-slate-100 p-1 rounded">position</code> controls document placement.</p>
                    <ul class="list-disc list-inside text-xs text-slate-600 space-y-2">
                        <li><strong>block:</strong> Takes full available width on a new line (div, p, h1).</li>
                        <li><strong>inline:</strong> Takes only content width without new lines (span, a).</li>
                        <li><strong>relative:</strong> Offsets relative to normal static position.</li>
                        <li><strong>absolute:</strong> Positioned relative to nearest positioned parent.</li>
                    </ul>
                `
            },
            {
                id: "mod6",
                num: "06",
                title: "Layout with CSS Flexbox",
                desc: "1D layout rows/columns, main & cross axis alignment.",
                notes: `
                    <h3 class="text-xl font-bold text-slate-900 mb-3">Module 6: CSS Flexbox Layouts</h3>
                    <p class="text-sm text-slate-600 mb-4">Flexbox enables 1-dimensional row/column layouts with automatic space distribution.</p>
                    <div class="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs font-mono mb-4">
                        .container {<br>
                        &nbsp;&nbsp;display: flex;<br>
                        &nbsp;&nbsp;justify-content: space-between; /* Main Axis */<br>
                        &nbsp;&nbsp;align-items: center; /* Cross Axis */<br>
                        &nbsp;&nbsp;gap: 20px;<br>
                        }
                    </div>
                `
            },
            {
                id: "mod7",
                num: "07",
                title: "Hover & Pseudo-Classes",
                desc: "Element state interaction and button hover transitions.",
                notes: `
                    <h3 class="text-xl font-bold text-slate-900 mb-3">Module 7: Interactive Pseudo-Classes</h3>
                    <p class="text-sm text-slate-600 mb-4">Pseudo-classes style elements dynamically based on user cursor interactions.</p>
                    <div class="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs font-mono mb-4">
                        .btn:hover {<br>
                        &nbsp;&nbsp;background-color: #0284c7;<br>
                        &nbsp;&nbsp;transform: translateY(-2px);<br>
                        &nbsp;&nbsp;transition: all 0.3s ease;<br>
                        }
                    </div>
                `
            },
            {
                id: "mod8",
                num: "08",
                title: "Responsive Media Queries",
                desc: "Mobile-first breakpoints and adaptable screen styling.",
                notes: `
                    <h3 class="text-xl font-bold text-slate-900 mb-3">Module 8: Responsive Design & Media Queries</h3>
                    <p class="text-sm text-slate-600 mb-4">Media queries adapt page layouts across mobile, tablet, and desktop viewports.</p>
                    <div class="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs font-mono mb-4">
                        @media (max-width: 768px) {<br>
                        &nbsp;&nbsp;.container {<br>
                        &nbsp;&nbsp;&nbsp;&nbsp;flex-direction: column;<br>
                        &nbsp;&nbsp;}<br>
                        }
                    </div>
                `
            }
        ];

        // Init Chart.js
        document.addEventListener('DOMContentLoaded', () => {
            initTimeChart();
            renderModuleMenu();
            selectModule('mod1');
            updateBoxModel();
            updateFlexSandbox();
            calcSpecificity();
        });

        // Tab Switcher
        function switchTab(tabId) {
            const tabs = ['dashboard', 'modules', 'sandboxes', 'exercise'];
            if (!tabs.includes(tabId)) tabId = 'dashboard';
            history.replaceState(null, '', `#${tabId}`);
            tabs.forEach(t => {
                document.getElementById(`view-${t}`).classList.add('hidden');
                const btn = document.getElementById(`nav-${t}`);
                if (btn) {
                    btn.classList.remove('bg-brand-50', 'text-brand-600');
                    btn.classList.add('text-slate-600');
                }
            });

            document.getElementById(`view-${tabId}`).classList.remove('hidden');
            const activeBtn = document.getElementById(`nav-${tabId}`);
            if (activeBtn) {
                activeBtn.classList.add('bg-brand-50', 'text-brand-600');
                activeBtn.classList.remove('text-slate-600');
            }

            // Sync Mobile Select
            const mobileSelect = document.getElementById('mobile-nav');
            if (mobileSelect) mobileSelect.value = tabId;
        }

        // Render Module Directory
        function renderModuleMenu() {
            const container = document.getElementById('module-menu');
            container.innerHTML = modulesData.map(m => `
                <button onclick="selectModule('${m.id}')" id="mod-btn-${m.id}" class="w-full text-left p-2.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between text-slate-600 hover:bg-slate-100">
                    <span><strong class="text-brand-600 mr-2">${m.num}.</strong> ${m.title}</span>
                    <i class="fa-solid fa-chevron-right text-[10px] text-slate-400"></i>
                </button>
            `).join('');
        }

        function selectModule(modId) {
            modulesData.forEach(m => {
                const btn = document.getElementById(`mod-btn-${m.id}`);
                if (btn) btn.classList.remove('bg-brand-50', 'text-brand-600', 'font-bold');
            });
            const activeBtn = document.getElementById(`mod-btn-${modId}`);
            if (activeBtn) activeBtn.classList.add('bg-brand-50', 'text-brand-600', 'font-bold');

            const mod = modulesData.find(m => m.id === modId);
            if (mod) {
                const i = modulesData.indexOf(mod);
                const link = (m, label) => m
                    ? `<button onclick="selectModule('${m.id}')" class="px-3 py-2 rounded-md text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700">${label}</button>`
                    : '<span></span>';
                document.getElementById('module-content-display').innerHTML = mod.notes +
                    `<div class="flex justify-between mt-6 pt-4 border-t border-slate-100">${link(modulesData[i - 1], '← Previous lesson')}${link(modulesData[i + 1], 'Next lesson →')}</div>`;
            }
        }

        // Time Allocation Chart.js
        function initTimeChart() {
            if (typeof Chart === 'undefined') return;
            const ctx = document.getElementById('timeChart').getContext('2d');
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Intro/Syntax', 'Selectors', 'Box Model', 'Flexbox', 'Media Queries', 'Hands-On Lab'],
                    datasets: [{
                        label: 'Minutes Allocated',
                        data: [10, 10, 15, 15, 10, 15],
                        backgroundColor: '#0284c7',
                        borderRadius: 6
                    }]
                },
                options: {
                    indexAxis: 'y',
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        x: {
                            grid: { display: false },
                            ticks: { font: { size: 10 } }
                        },
                        y: {
                            grid: { display: false },
                            ticks: { font: { size: 10 } }
                        }
                    }
                }
            });
        }

        // Tool 1: Box Model Update
        function updateBoxModel() {
            const w = parseInt(document.getElementById('bm-input-width').value);
            const p = parseInt(document.getElementById('bm-input-padding').value);
            const b = parseInt(document.getElementById('bm-input-border').value);
            const m = parseInt(document.getElementById('bm-input-margin').value);

            document.getElementById('bm-val-width').textContent = `${w}px`;
            document.getElementById('bm-val-padding').textContent = `${p}px`;
            document.getElementById('bm-val-border').textContent = `${b}px`;
            document.getElementById('bm-val-margin').textContent = `${m}px`;

            const totalWidth = w + (p * 2) + (b * 2);
            document.getElementById('bm-total-calc').textContent = `Total Rendered Width: ${totalWidth}px`;

            // Adjust Visual Div Padding/Borders
            const visMargin = document.getElementById('bm-visual-margin');
            const visBorder = document.getElementById('bm-visual-border');
            const visPadding = document.getElementById('bm-visual-padding');
            const visContent = document.getElementById('bm-visual-content');

            visMargin.style.padding = `${m}px`;
            visBorder.style.borderWidth = `${b}px`;
            visPadding.style.padding = `${p}px`;
            visContent.style.width = `${w}px`;
        }

        // Tool 2: Flexbox Sandbox Update
        function updateFlexSandbox() {
            const dir = document.getElementById('flex-dir').value;
            const justify = document.getElementById('flex-justify').value;
            const align = document.getElementById('flex-align').value;
            const gap = document.getElementById('flex-gap').value;

            const container = document.getElementById('flex-target-container');
            container.className = `bg-slate-100 border-2 border-dashed border-slate-300 rounded-xl p-4 min-h-[300px] h-full flex ${dir} ${justify} ${align} ${gap} transition-all`;

            const value = (id) => document.getElementById(id).selectedOptions[0].text.split(' ')[0];

            document.getElementById('flex-code-out').textContent =
`display: flex;
flex-direction: ${value('flex-dir')};
justify-content: ${value('flex-justify')};
align-items: ${value('flex-align')};
gap: ${value('flex-gap')};`;
        }

        // Tool 3: Specificity Calculator
        function calcSpecificity() {
            const inline = parseInt(document.getElementById('spec-inline').value) || 0;
            const id = parseInt(document.getElementById('spec-id').value) || 0;
            const cls = parseInt(document.getElementById('spec-class').value) || 0;
            const elem = parseInt(document.getElementById('spec-element').value) || 0;

            document.getElementById('spec-score-display').textContent = `${inline} ${id} ${cls} ${elem}`;
        }

        function setSpecificityPreset(type) {
            if (type === 'p') {
                document.getElementById('spec-inline').value = 0;
                document.getElementById('spec-id').value = 0;
                document.getElementById('spec-class').value = 0;
                document.getElementById('spec-element').value = 1;
            } else if (type === '.card .title') {
                document.getElementById('spec-inline').value = 0;
                document.getElementById('spec-id').value = 0;
                document.getElementById('spec-class').value = 2;
                document.getElementById('spec-element').value = 0;
            } else if (type === '#header .nav-item:hover') {
                document.getElementById('spec-inline').value = 0;
                document.getElementById('spec-id').value = 1;
                document.getElementById('spec-class').value = 2;
                document.getElementById('spec-element').value = 0;
            } else if (type === 'inline') {
                document.getElementById('spec-inline').value = 1;
                document.getElementById('spec-id').value = 0;
                document.getElementById('spec-class').value = 0;
                document.getElementById('spec-element').value = 0;
            }
            calcSpecificity();
        }

        // Exercise Toggle Mode
        function toggleExMode(mode) {
            ['preview', 'html', 'css'].forEach(m => {
                document.getElementById(`ex-panel-${m}`).classList.add('hidden');
                const btn = document.getElementById(`btn-ex-${m}`);
                btn.classList.remove('bg-white', 'text-slate-800', 'shadow-sm');
                btn.classList.add('text-slate-600');
            });

            document.getElementById(`ex-panel-${mode}`).classList.remove('hidden');
            const activeBtn = document.getElementById(`btn-ex-${mode}`);
            activeBtn.classList.add('bg-white', 'text-slate-800', 'shadow-sm');
            activeBtn.classList.remove('text-slate-600');
        }

        // Filter Cheat Sheet
        function filterCheatSheet() {
            const input = document.getElementById('cheatsheet-search').value.toLowerCase();
            const rows = document.querySelectorAll('#cheatsheet-table tbody tr');
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(input) ? '' : 'none';
            });
        }
    
// Copy buttons on the exercise code
document.querySelectorAll('#ex-panel-html pre, #ex-panel-css pre').forEach(pre => {
    const button = document.createElement('button');
    button.textContent = 'Copy code';
    button.className = 'mb-2 px-3 py-1.5 rounded-md text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700';
    button.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(pre.textContent);
            button.textContent = 'Copied';
        } catch {
            button.textContent = 'Copy failed';
        }
        setTimeout(() => (button.textContent = 'Copy code'), 1500);
    });
    pre.before(button);
});

// Open the tab named in the URL
window.addEventListener('load', () => switchTab(location.hash.slice(1)));
