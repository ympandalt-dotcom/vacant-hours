// Sends visitors of a copied site back to the original one.
// This can't stop GitHub's Fork button, and someone who edits the code can remove it.
(function(){
 const h=location.hostname.toLowerCase(),mine='ympandalt-dotcom.github.io';
 const local=location.protocol==='file:'||h==='localhost'||h==='127.0.0.1';
 if(!local&&h!==mine){location.replace('https://'+mine+'/vacant-hours/');document.documentElement.innerHTML=''}
})();
