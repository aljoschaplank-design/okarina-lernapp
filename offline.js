// Relative scope is important for https://username.github.io/repository/.
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 navigator.serviceWorker.register('./sw.js').catch(error=>console.info('Offline-Modus nicht verfügbar:',error.message))
}
