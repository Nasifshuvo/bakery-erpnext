
console.log('Branding loaded');

frappe.provide('frappe.ui');

const original_translation = window.__;
window.__ = function(txt, args, context) {
    const replacements = {
        'ERPNext': 'Business Core',
        'Frappe': 'Core',
        'Login to Frappe': 'Login to Business Core',
        'Powered by ERPNext': 'Powered by Business Core',
        'Frappe Framework': 'System Core'
    };
    if (replacements[txt]) {
        return replacements[txt];
    }
    return original_translation(txt, args, context);
};

$(document).on('app_ready ready', () => {
    // Desktop replacement
    if (window.frappe && frappe.desk) {
        $('.navbar-brand .app-logo').attr('src', '/assets/custom_branding/logo.png');
        document.title = document.title.replace('ERPNext', 'Business Core');
    }
    
    // Website replacement (e.g. Login page)
    $('h4:contains("Login to Frappe")').text('Login to Business Core');
    $('a:contains("ERPNext")').text('Business Core');
    $('div:contains("© ERP")').each(function() {
        $(this).html($(this).html().replace('© ERP', '© Business Core'));
    });
});
