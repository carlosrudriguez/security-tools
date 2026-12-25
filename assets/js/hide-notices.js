(function($) {
    'use strict';

    $(document).ready(function() {
        var isSettingsPage = !!(window.securityToolsHideNotices && window.securityToolsHideNotices.isSettingsPage);

        function hideNotices() {
            var notices = $('.notice, .error, .updated, .update-nag');

            if (isSettingsPage) {
                notices.not('.security-tools-notice').hide();
                return;
            }

            notices.hide();
        }

        // Notices added later are covered by the feature's inline CSS.
        hideNotices();
    });
})(jQuery);
