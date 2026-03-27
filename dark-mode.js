(function () {
    const initDarkMode = () => {
        const isDark = localStorage.getItem('theme_dark') === 'true';

        // Inject the CSS filter hack if missing
        if (!document.getElementById('darkThemeStyles')) {
            const style = document.createElement('style');
            style.id = 'darkThemeStyles';
            style.innerHTML = `
                /* Base Body Overrides */
                html.dark-theme, html.dark-theme body {
                    background-color: #111827 !important;
                    color: #f3f4f6 !important;
                }

                /* Background Colors */
                html.dark-theme .bg-white { background-color: #1f2937 !important; }
                html.dark-theme .bg-gray-50 { background-color: #374151 !important; }
                html.dark-theme .bg-gray-100 { background-color: #4b5563 !important; }
                html.dark-theme .bg-gray-200 { background-color: #4b5563 !important; }
                
                html.dark-theme .bg-red-50 { background-color: rgba(239, 68, 68, 0.1) !important; }
                html.dark-theme .bg-blue-50 { background-color: rgba(59, 130, 246, 0.1) !important; }
                html.dark-theme .bg-green-50 { background-color: rgba(16, 185, 129, 0.1) !important; }
                html.dark-theme .bg-purple-50 { background-color: rgba(139, 92, 246, 0.1) !important; }
                
                /* Text Colors */
                html.dark-theme .text-black, 
                html.dark-theme .text-gray-900,
                html.dark-theme h1, html.dark-theme h2, html.dark-theme h3, html.dark-theme h4 { color: #f9fafb !important; }
                html.dark-theme .text-gray-700, html.dark-theme .text-gray-600 { color: #d1d5db !important; }
                html.dark-theme .text-gray-500 { color: #9ca3af !important; }
                html.dark-theme .text-gray-400 { color: #6b7280 !important; }

                /* Border Colors */
                html.dark-theme .border-gray-50,
                html.dark-theme .border-gray-100 { border-color: #374151 !important; }
                html.dark-theme .border-gray-200 { border-color: #4b5563 !important; }
                html.dark-theme .border-gray-300 { border-color: #6b7280 !important; }

                /* Interactive & Accents */
                html.dark-theme button.bg-black, html.dark-theme a.bg-black { 
                    background-color: #3b82f6 !important; 
                    color: #ffffff !important; 
                    border-color: #3b82f6 !important;
                }
                html.dark-theme .hover\\:bg-black:hover {
                    background-color: #3b82f6 !important;
                    color: #ffffff !important;
                }
                html.dark-theme .hover\\:text-black:hover { color: #ffffff !important; }
                html.dark-theme .border-b-2.border-black { 
                    border-color: #3b82f6 !important; 
                    color: #3b82f6 !important; 
                }
                html.dark-theme button.border-black, html.dark-theme a.border-black { border-color: #6b7280 !important; }

                /* Shadows */
                html.dark-theme .shadow-sm, html.dark-theme .shadow-md,
                html.dark-theme .shadow-lg, html.dark-theme .shadow-2xl {
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.2) !important;
                }

                /* SVG strokes and specific icons */
                html.dark-theme svg.text-gray-700 { stroke: #d1d5db !important; }
                html.dark-theme path.text-gray-100 { stroke: #4b5563 !important; }
                html.dark-theme path.text-black { stroke: #3b82f6 !important; }
                
                /* Sidebar specific deep dark */
                html.dark-theme aside { background-color: #0b0f19 !important; border-right: 1px solid #1f2937; }
                html.dark-theme aside .bg-white\\/10 { background-color: rgba(59, 130, 246, 0.15) !important; color: #3b82f6 !important; }

                /* Navigation Specifics */
                html.dark-theme .group:hover .group-hover\\:border-black { border-color: #3b82f6 !important; }
                html.dark-theme input { background-color: #1f2937 !important; color: #f9fafb !important; border-color: #374151 !important; }
                html.dark-theme select { background-color: #1f2937 !important; color: #f9fafb !important; border-color: #374151 !important; }
            `;
            document.head.appendChild(style);
        }

        if (isDark) {
            document.documentElement.classList.add('dark-theme');
            document.documentElement.classList.remove('dark-mode');
        } else {
            document.documentElement.classList.remove('dark-theme');
            document.documentElement.classList.remove('dark-mode');
        }
    };

    // Run immediately to prevent flash
    initDarkMode();

    // Export handler if needed for dynamic toggles
    window.toggleGlobalDarkMode = function (enable) {
        localStorage.setItem('theme_dark', enable);
        initDarkMode();
    }
})();
