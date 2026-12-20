const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function chart(title,rows) {
  if(rows.some(r=>!Number.isFinite(r.value)||r.value<0))throw Error('nonnegative data only');
  const max=Math.max(1,...rows.map(r=>r.value));
  return '<table><caption>'+escape(title)+'</caption><thead><tr><th>Label</th><th>Value</th></tr></thead><tbody>'+
    rows.map(({label,value})=>'<tr><th scope="row">'+escape(label)+'</th><td>'+value+
      ' <meter aria-hidden="true" min="0" max="'+max+'" value="'+value+'"></meter></td></tr>').join('')+'</tbody></table>';
}
