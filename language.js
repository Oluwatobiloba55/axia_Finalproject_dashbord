const i18nDict = {
    // English is assumed baseline, mapped purely for reverse referencing
    en: {
        "Settings": "Settings",
        "Notifications": "Notifications",
        "Courses": "Courses",
        "The Newest": "The Newest",
        "Top Rated": "Top Rated",
        "Most Popular": "Most Popular",
        "All Courses": "All Courses",
        "Account Settings": "Account Settings",
        "Manage your application preferences and security.": "Manage your application preferences and security.",
        "App Preferences": "App Preferences",
        "Email Notifications": "Email Notifications",
        "Receive weekly summaries and course updates directly to your inbox.": "Receive weekly summaries and course updates directly to your inbox.",
        "Dark Mode": "Dark Mode",
        "Enable an experimental dark theme across the dashboard.": "Enable an experimental dark theme across the dashboard.",
        "Interface Language": "Interface Language",
        "Change the primary language for your environment.": "Change the primary language for your environment.",
        "Security & Privacy": "Security & Privacy",
        "Current Password": "Current Password",
        "New Password": "New Password",
        "Update Password": "Update Password",
        "Danger Zone": "Danger Zone",
        "Permanently delete your account. This action is irreversible.": "Permanently delete your account. This action is irreversible.",
        "Delete Account": "Delete Account",
        "Back": "Back",
        "Back to Overview": "Back to Overview",
        "Your statistics": "Your statistics",
        "Learning Hours": "Learning Hours",
        "My Courses": "My Courses",
        "Learn even more!": "Learn even more!",
        "Unlock premium features only for $9.99 per month.": "Unlock premium features only for $9.99 per month.",
        "Go Premium": "Go Premium",
        "Continue": "Continue",
        "View course": "View course",
        "Search...": "Search...",
        "Ongoing Courses": "Ongoing Courses",
        "Pick up right where you left off.": "Pick up right where you left off.",
        "Resume": "Resume"
    },
    es: {
        "Settings": "Configuración",
        "Notifications": "Notificaciones",
        "Courses": "Cursos",
        "The Newest": "Más Recientes",
        "Top Rated": "Mejor Valorados",
        "Most Popular": "Más Populares",
        "All Courses": "Todos los Cursos",
        "Account Settings": "Configuración de Cuenta",
        "Manage your application preferences and security.": "Administre sus preferencias y seguridad de la aplicación.",
        "App Preferences": "Preferencias de la Aplicación",
        "Email Notifications": "Notificaciones por Correo",
        "Receive weekly summaries and course updates directly to your inbox.": "Reciba resúmenes semanales y actualizaciones directamente en su correo.",
        "Dark Mode": "Modo Oscuro",
        "Enable an experimental dark theme across the dashboard.": "Habilite un tema oscuro experimental en todo el panel.",
        "Interface Language": "Idioma de Interfaz",
        "Change the primary language for your environment.": "Cambie el idioma principal de su entorno.",
        "Security & Privacy": "Seguridad y Privacidad",
        "Current Password": "Contraseña Actual",
        "New Password": "Nueva Contraseña",
        "Update Password": "Actualizar Contraseña",
        "Danger Zone": "Zona de Peligro",
        "Permanently delete your account. This action is irreversible.": "Elimina permanentemente tu cuenta. Esta acción no se puede deshacer.",
        "Delete Account": "Eliminar Cuenta",
        "Back": "Volver",
        "Back to Overview": "Volver al Resumen",
        "Your statistics": "Tus estadísticas",
        "Learning Hours": "Horas de Estudio",
        "My Courses": "Mis Cursos",
        "Learn even more!": "¡Aprende mucho más!",
        "Unlock premium features only for $9.99 per month.": "Desbloquea funciones premium por solo $9.99 al mes.",
        "Go Premium": "Cámbiate a Premium",
        "Continue": "Continuar",
        "View course": "Ver curso",
        "Search...": "Buscar...",
        "Ongoing Courses": "Cursos en Curso",
        "Pick up right where you left off.": "Retoma exactamente donde lo dejaste.",
        "Resume": "Reanudar"
    },
    fr: {
        "Settings": "Paramètres",
        "Notifications": "Notifications",
        "Courses": "Cours",
        "The Newest": "Plus Récents",
        "Top Rated": "Mieux Notés",
        "Most Popular": "Plus Populaires",
        "All Courses": "Tous les Cours",
        "Account Settings": "Paramètres du Compte",
        "Manage your application preferences and security.": "Gérez vos préférences de la application et la sécurité.",
        "App Preferences": "Préférences de l'App",
        "Email Notifications": "Notifications par Email",
        "Receive weekly summaries and course updates directly to your inbox.": "Recevez des résumés hebdomadaires directement dans votre boîte de réception.",
        "Dark Mode": "Mode Sombre",
        "Enable an experimental dark theme across the dashboard.": "Activez un thème sombre expérimental sur le tableau de bord.",
        "Interface Language": "Langue de l'Interface",
        "Change the primary language for your environment.": "Changez la langue principale de votre environnement.",
        "Security & Privacy": "Sécurité et Confidentialité",
        "Current Password": "Mot de Passe Actuel",
        "New Password": "Nouveau Mot de Passe",
        "Update Password": "Mettre à jour",
        "Danger Zone": "Zone de Danger",
        "Permanently delete your account. This action is irreversible.": "Supprimez définitivement votre compte. Cette action est irréversible.",
        "Delete Account": "Supprimer le compte",
        "Back": "Retour",
        "Back to Overview": "Retour à l'Aperçu",
        "Your statistics": "Vos statistiques",
        "Learning Hours": "Heures d'Apprentissage",
        "My Courses": "Mes Cours",
        "Learn even more!": "Apprenez encore plus!",
        "Unlock premium features only for $9.99 per month.": "Débloquez les fonctionnalités premium pour 9,99 $ / mois.",
        "Go Premium": "Passer Premium",
        "Continue": "Continuer",
        "View course": "Voir le cours",
        "Search...": "Rechercher...",
        "Ongoing Courses": "Cours en Cours",
        "Pick up right where you left off.": "Reprenez là où vous vous êtes arrêté.",
        "Resume": "Reprendre"
    }
};

(function () {
    function translateNode(node, targetLang) {
        if (node.nodeType === Node.TEXT_NODE) {
            let originalText = node.originalText;
            if (!originalText) {
                originalText = node.textContent.trim();
                // Avoid empty strings or single symbols
                if (originalText !== "" && originalText.length > 2 && isNaN(originalText)) {
                    node.originalText = originalText;
                }
            }

            if (originalText && i18nDict[targetLang] && i18nDict[targetLang][originalText]) {
                node.textContent = node.textContent.replace(originalText, i18nDict[targetLang][originalText]);
                node.currentTranslated = i18nDict[targetLang][originalText];
            } else if (originalText && targetLang === 'en') {
                // Restore to English
                if (node.currentTranslated) {
                    node.textContent = node.textContent.replace(node.currentTranslated, originalText);
                    node.currentTranslated = null;
                }
            }
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            if (node.tagName === 'SCRIPT' || node.tagName === 'STYLE') return;
            // Also checking placeholders
            if (node.placeholder) {
                if (!node.originalPlaceholder) node.originalPlaceholder = node.placeholder;
                if (i18nDict[targetLang] && i18nDict[targetLang][node.originalPlaceholder]) {
                    node.placeholder = i18nDict[targetLang][node.originalPlaceholder];
                } else if (targetLang === 'en') {
                    node.placeholder = node.originalPlaceholder;
                }
            }
            node.childNodes.forEach(child => translateNode(child, targetLang));
        }
    }

    const applyLanguage = (lang) => {
        translateNode(document.body, lang);
    }

    window.GlobalLanguageSwitch = function (lang) {
        localStorage.setItem('theme_lang', lang);
        applyLanguage(lang);
    };

    document.addEventListener('DOMContentLoaded', () => {
        const savedLang = localStorage.getItem('theme_lang') || 'en';
        if (savedLang !== 'en') {
            // Standard render translations
            setTimeout(() => applyLanguage(savedLang), 50);

            // Secondary pass for dynamically simulated fetches (Dashboard)
            setTimeout(() => applyLanguage(savedLang), 650);
        }
    });

    // We must expose translation function for dynamically appended components
    window.translateComponent = function () {
        const savedLang = localStorage.getItem('theme_lang') || 'en';
        if (savedLang !== 'en') applyLanguage(savedLang);
    };
})();
