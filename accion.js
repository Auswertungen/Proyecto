// Lógica exclusiva para Física I UNAM
document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar-menu');
    const contentArea = document.getElementById('content-area');
    const searchInput = document.getElementById('search-input');

    let allTopics = [];

    // Render Navigation Menu
    function renderMenu() {
        allTopics = [];
        let html = '';
        physicsData.modules.forEach(module => {
            html += `
                <div class="nav-module">
                    <div class="nav-module-title">
                        <span>${module.title}</span>
                    </div>
                    <ul class="nav-topic-list">
            `;
            module.topics.forEach(topic => {
                allTopics.push({...topic, moduleTitle: module.title});
                html += `
                    <li class="nav-topic-item" data-id="${topic.id}">
                        <i class="fas fa-chevron-right text-xs mr-2 text-sky-500"></i>
                        ${topic.title}
                    </li>
                `;
            });
            html += `
                    </ul>
                </div>
            `;
        });
        sidebar.innerHTML = html;

        // Add Click Handlers for Menu Items
        document.querySelectorAll('.nav-topic-item').forEach(item => {
            item.addEventListener('click', () => {
                document.querySelectorAll('.nav-topic-item').forEach(el => el.classList.remove('active'));
                item.classList.add('active');
                const topicId = item.getAttribute('data-id');
                displayTopic(topicId);
                if (window.innerWidth < 768) {
                    contentArea.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    // Display Topic Content
    window.displayTopic = function(topicId) {
        let selectedTopic = null;
        let parentModule = '';

        for (const mod of physicsData.modules) {
            const found = mod.topics.find(t => t.id === topicId);
            if (found) {
                selectedTopic = found;
                parentModule = mod.title;
                break;
            }
        }

        if (!selectedTopic) return;

        let infographicHtml = '';
        if (selectedTopic.infographic) {
            infographicHtml = `
                <div class="mt-5 pt-4 border-t border-slate-100">
                    <img src="${selectedTopic.infographic.src}" alt="${selectedTopic.infographic.alt}" class="w-full rounded-lg border border-slate-200 shadow-xs">
                    <p class="text-xs text-slate-500 mt-2 text-center">${selectedTopic.infographic.caption}</p>
                </div>
            `;
        }

        let tableHtml = '';
        if (selectedTopic.table && selectedTopic.table.length > 0) {
            const col1Header = selectedTopic.tableHeaders ? selectedTopic.tableHeaders[0] : 'Concepto / Magnitud';
            const col2Header = selectedTopic.tableHeaders ? selectedTopic.tableHeaders[1] : 'Expresión / Unidad (SI)';
            tableHtml = `
                <div class="table-container my-5 overflow-x-auto rounded-xl border border-slate-200">
                    <table class="w-full text-left text-sm">
                        <thead>
                            <tr class="border-b border-slate-200 bg-sky-50/70">
                                <th class="p-3 font-semibold text-sky-900">${col1Header}</th>
                                <th class="p-3 font-semibold text-sky-900">${col2Header}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${selectedTopic.table.map(row => `
                                <tr class="border-b border-slate-100 hover:bg-slate-50">
                                    <td class="p-3 text-slate-700 font-medium">${row.col1}</td>
                                    <td class="p-3 font-mono text-sky-700 bg-slate-50/50">${row.col2}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }

        let exampleHtml = '';
        if (selectedTopic.example) {
            exampleHtml = `
                <div class="example-card my-6 p-5 rounded-xl border border-sky-100 bg-gradient-to-br from-sky-50/50 to-white shadow-sm">
                    <div class="flex items-center gap-2 mb-3 text-sky-800 font-bold text-base">
                        <i class="fas fa-lightbulb text-amber-500"></i> Ejemplo Práctico Resuelto
                    </div>
                    <p class="font-medium text-slate-800 mb-3">${selectedTopic.example.problem}</p>
                    <div class="space-y-2 text-sm text-slate-700 bg-white p-4 rounded-lg border border-slate-100">
                        ${selectedTopic.example.steps.map(step => `<p class="leading-relaxed">• ${step}</p>`).join('')}
                    </div>
                </div>
            `;
        }

        let exercisesHtml = '';
        if (selectedTopic.exercises && selectedTopic.exercises.length > 0) {
            exercisesHtml = `
                <div class="exercises-section my-6">
                    <h3 class="text-base font-bold text-slate-800 mb-3 flex items-center gap-2">
                        <i class="fas fa-pencil-alt text-emerald-600"></i> Ejercicios Propuestos
                    </h3>
                    <div class="space-y-3">
                        ${selectedTopic.exercises.map((ex, idx) => `
                            <div class="p-4 rounded-xl border border-slate-200 bg-white hover:border-sky-200 transition-colors">
                                <p class="text-sm font-medium text-slate-700 mb-2">${idx + 1}. ${ex.question}</p>
                                <button onclick="toggleAnswer('ans-${idx}')" class="text-xs font-semibold text-sky-600 hover:text-sky-800 focus:outline-none flex items-center gap-1">
                                    <span>Ver respuesta</span>
                                    <i class="fas fa-chevron-down text-[10px]"></i>
                                </button>
                                <div id="ans-${idx}" class="hidden mt-2 p-2.5 rounded bg-emerald-50 text-emerald-900 text-xs font-semibold border border-emerald-100">
                                    Respuesta: ${ex.answer}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        contentArea.innerHTML = `
            <div class="animate-fadeIn">
                <div class="mb-2">
                    <span class="text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-100">${parentModule}</span>
                </div>
                <h1 class="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">${selectedTopic.title}</h1>
                
                <div class="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-4">
                    <div class="p-5 bg-white rounded-xl border border-slate-200/80 shadow-xs">
                        <h2 class="text-xs uppercase tracking-wider font-bold text-slate-400 mb-3">Teoría, Conceptos y Fórmulas Fundamentales</h2>
                        <p class="whitespace-pre-line text-sm text-slate-700 leading-relaxed">${selectedTopic.theory}</p>
                        ${infographicHtml}
                    </div>
                </div>

                ${tableHtml}
                ${exampleHtml}
                ${exercisesHtml}
            </div>
        `;
    };

    // Toggle Answer Visibility
    window.toggleAnswer = function(id) {
        const el = document.getElementById(id);
        if (el) {
            el.classList.toggle('hidden');
        }
    };

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            if (!query) {
                renderMenu();
                return;
            }

            const filtered = allTopics.filter(t => 
                t.title.toLowerCase().includes(query) || 
                t.theory.toLowerCase().includes(query)
            );

            let html = '<div class="p-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Resultados de Búsqueda</div>';
            if (filtered.length === 0) {
                html += '<div class="p-3 text-sm text-slate-500">No se encontraron temas.</div>';
            } else {
                html += '<ul class="nav-topic-list">';
                filtered.forEach(topic => {
                    html += `
                        <li class="nav-topic-item" data-id="${topic.id}">
                            <div class="text-xs text-sky-600 font-medium">${topic.moduleTitle}</div>
                            <div class="font-medium text-slate-700">${topic.title}</div>
                        </li>
                    `;
                });
                html += '</ul>';
            }
            sidebar.innerHTML = html;

            document.querySelectorAll('.nav-topic-item').forEach(item => {
                item.addEventListener('click', () => {
                    const topicId = item.getAttribute('data-id');
                    displayTopic(topicId);
                });
            });
        });
    }

    // Initialize Menu and load first topic
    renderMenu();
    if (physicsData.modules.length > 0 && physicsData.modules[0].topics.length > 0) {
        const firstTopicId = physicsData.modules[0].topics[0].id;
        displayTopic(firstTopicId);
        const firstElem = document.querySelector(`[data-id="${firstTopicId}"]`);
        if (firstElem) firstElem.classList.add('active');
    }
});