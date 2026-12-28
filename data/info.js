/* The "Exam info" page: facts about the exam itself, kept outside the tree. Checked 29 December 2026; fees and centres change, so recheck the sources. */
const INFO=(()=>{
const a=(t,u)=>`<a target="_blank" rel="noopener" href="${u}">${t}</a>`, ul=x=>`<ul>${x.map(i=>`<li>${i}</li>`).join('')}</ul>`;
const ETS='https://www.ets.org/gre/test-takers/general-test/';
const place=(t,where,notes,btn)=>`<div class="real"><p><b>${t}</b></p><p>${where}</p><p class="meta">${notes}</p>${btn.map(([n,u])=>`<a class="btn" ${u.startsWith('tel:')?'':'target="_blank" rel="noopener" '}href="${u}">${n}</a>`).join(' ')}</div>`;
const S=[
['Format',`<p>Five sections on a computer, about 1 hour 58 minutes, with no scheduled break.</p>`
 +tbl(['Section','Questions','Time'],[['Writing','1 essay','30 min'],['Verbal 1','12','18 min'],['Verbal 2','15','23 min'],['Quant 1','12','21 min'],['Quant 2','15','26 min']])
 +ul(['Writing always comes first. Verbal and Quant can follow in any order.',
 'The first Verbal and first Quant sections are of average difficulty. How you do on each one sets how hard the second one is.',
 'Quant has an on-screen calculator. You cannot bring your own.'])],
['Marks',tbl(['Part','Scale','Steps','Average'],[['Verbal','130–170','1 point','151.4'],['Quant','130–170','1 point','157.6'],['Writing','0–6','half a point','3.5']])
 +ul(['The “total out of 340” people quote is Verbal plus Quant. Writing is always separate.',
 'Your Verbal and Quant scores depend on how many you get right across both sections, and on how hard those sections were.',
 'There is no pass mark. Each university decides what it wants.'])
 +`<h3>What a score means</h3><p>The percentage of test takers who scored lower than you:</p>`
 +tbl(['Score','Verbal','Quant'],[['170','99%','89%'],['165','95%','67%'],['160','82%','50%'],['155','64%','37%'],['150','39%','23%'],['145','21%','12%']])
 +tbl(['Writing','Scored lower'],[['5.0','93%'],['4.5','85%'],['4.0','63%'],['3.5','40%'],['3.0','16%']])
 +`<p class="meta">Averages and percentages cover everyone who tested from July 2022 to June 2025.</p>`],
['Where to take it in Bangladesh',`<p>Two test centres, both in Dhaka. You book and pay on the ETS website, not at the centre.</p>`
 +place('American Alumni Association (AAA)','Delta Dahlia Tower, 3rd floor, 36 Kemal Ataturk Avenue, Banani, Dhaka 1213','Prometric test centre.',[['Map','https://www.google.com/maps/search/?api=1&query=American+Alumni+Association+Delta+Dahlia+Tower+Banani+Dhaka'],['Website','https://aaa.net.bd/computer-based-test-center/']])
 +place('Luminedge Bangladesh','Gawsia Twin Peak, level 12, 743 Satmasjid Road, Dhanmondi 9/A, Dhaka 1205','Also a coaching centre.',[['Map','https://www.google.com/maps/search/?api=1&query=Luminedge+Gawsia+Twin+Peak+Satmasjid+Road+Dhaka'],['Website','https://luminedge.com.bd/gre-coaching-official-test-center-in-dhanmondi-dhaka/']])
 +`<p class="meta" style="margin-top:12px">These two came up in ETS's centre search in November 2026, as reported by FICC. Seats and centres change, so your ETS account has the final word.</p>
 <h3>Or at home</h3><p>The same test, at any hour, watched by a live proctor on camera.</p>`
 +ul(['Some universities do not accept the at-home test. Ask yours first.',
 'You must be alone in a quiet room, with your ears visible. No headset and no breaks.',
 'Notes go on a small whiteboard or plastic sheet, not paper.',
 'Verify your passport in the ETS ID app (IDVaaS) at least 72 hours before.',
 `Run the equipment check first. ${a('At-home rules',ETS+'test-day/at-home-test-day.html')}`])],
['Mock tests',`<h3>From ETS, online</h3>`
 +ul(['<b>POWERPREP Online:</b> two free full tests from the makers of the GRE. Test 1 can be taken untimed, but then gives no Verbal or Quant score.',
 '<b>POWERPREP PLUS:</b> three more, $44.95 each.'])
 +`<p><a class="btn" target="_blank" rel="noopener" href="${ETS}prepare/powerprep.html">Open POWERPREP</a></p><h3>In person, in Dhaka</h3>`
 +place('AAA, Banani','Official GRE practice tests under exam conditions, in the same building as the test centre.','Sunday to Thursday, 9 am to 6 pm. Book by phone, and ask the price: it is not listed.',[['Call 02 222281669','tel:+8802222281669'],['Website','https://aaa.net.bd/mock-exam-facilities/']])
 +place('Luminedge, Dhanmondi','Free mocks as part of its GRE course.','Ask whether you can take one without joining the course.',[['Website','https://luminedge.com.bd/gre-coaching-official-test-center-in-dhanmondi-dhaka/']])],
['Fees and booking',tbl(['What','US dollars'],[['The test','$249'],['Move the date','$55'],['Change the centre','$55'],['Extra score report, each','$40'],['Recheck the essay score','$60']])
 +ul(['ETS adds a 4% online service fee that is not refunded.',
 'Pay online by card or PayPal. Check that your bank card is enabled for international payments.',
 'Move or cancel at least 4 days before the test. Cancelling returns half the fee. After that you lose all of it.'])
 +`<p><a class="btn" target="_blank" rel="noopener" href="https://www.ets.org/mygre">ETS account and booking</a></p>`],
['ID',`<p>For Bangladeshi citizens testing in Bangladesh, ETS lists only one accepted ID: a <b>passport</b> with your name, photo and signature. An NID card is not on the list.</p>`
 +ul(['Bring the original, and make sure it has not expired.','Register with your name exactly as the passport prints it.'])],
['Results and retakes',ul(['Unofficial Verbal and Quant scores show on screen as soon as you finish.',
 'Official scores, with Writing, arrive in about 8 to 10 days.',
 'Four score reports are free if you choose the universities on test day.',
 'You choose which test dates a university sees. Some ask for all of them.',
 'Scores last 5 years.',
 'You can retake after 21 days, up to 5 times in any 12 months.'])],
['Sources',`<p class="meta">Checked 29 December 2026. From ETS: ${a('structure',ETS+'prepare/test-structure.html')}, ${a('fees',ETS+'register/fees.html')}, ${a('ID rules',ETS+'register/id-requirements.html')}, ${a('score data',"https://www.ets.org/pdfs/gre/gre-guide-table-1a.pdf")}, ${a('2026–27 bulletin','https://www.ets.org/content/dam/ets-org/pdfs/gre/gre-info-bulletin.pdf')}. Dhaka centres: their own websites and ${a('the FICC guide','https://ficc.com.bd/gre-general-test-from-bangladesh-guide')}.</p>`]];
return `<h2>Exam info</h2>`+S.map(([t,h])=>`<div class="sec">${t}</div>${h}`).join('')})();
