if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(
      (registration) => {
        console.log('SW registered: ', registration);

        // Check for updates
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // New content available
                if (confirm('يتوفر تحديث جديد. هل تريد تحديث التطبيق؟')) {
                  window.location.reload();
                }
              }
            });
          }
        });
      },
      (error) => {
        console.log('SW registration failed: ', error);
      }
    );
  });
}

// Request notification permission
if ('Notification' in window && Notification.permission === 'default') {
  // We'll request permission when user interacts with the app
  document.addEventListener('click', () => {
    Notification.requestPermission().then((permission) => {
      console.log('Notification permission:', permission);
    });
  }, { once: true });
}