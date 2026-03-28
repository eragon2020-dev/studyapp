import React from 'react';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

createInertiaApp({
    title: (title) => `${title} - StudyLineApp`,
    resolve: (name) => resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
    setup({ el, App, props }) {
        const root = React.createElement('div', { id: el.id, className: 'min-h-screen bg-gray-50' });
        el.replaceWith(root);
        return import('react-dom/client').then((ReactDOM) => {
            ReactDOM.createRoot(root).render(<App {...props} />);
        });
    },
    progress: {
        color: '#4F46E5',
    },
});
