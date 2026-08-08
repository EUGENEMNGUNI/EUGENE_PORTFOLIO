const events = [
    {t:'09:41:02', sev:'info', msg:'Session started — analyst <b>E. MNGUNI</b> authenticated'},
    {t:'09:41:15', sev:'watch', msg:'Reviewing anomalous <b>SQL query</b> pattern flagged on prod DB'},
    {t:'09:42:03', sev:'info', msg:'Cross‑referencing <b>Android</b> app permission diff vs. baseline'},
    {t:'09:42:40', sev:'high', msg:'Multiple failed logins detected — investigating source IP'},
    {t:'09:43:12', sev:'info', msg:'Java stack trace parsed — no injection indicators found'},
    {t:'09:43:55', sev:'watch', msg:'Reviewing IAM policy change on internal systems'},
    {t:'09:44:30', sev:'info', msg:'Ticket closed — false positive confirmed, logging findings'},
    {t:'09:45:10', sev:'high', msg:'Suspicious outbound connection flagged for triage'},
    {t:'09:45:48', sev:'info', msg:'Building detection rule from prior Java codebase knowledge'},
  ];
  const track = document.getElementById('feedTrack');
  function line(e){
    return `<div class="feed-line"><span class="t">${e.t}</span><span class="sev ${e.sev}">${e.sev.toUpperCase()}</span><span class="msg">${e.msg}</span></div>`;
  }
  const html = events.map(line).join('') ;
  track.innerHTML = html + html; // duplicate for seamless scroll loop