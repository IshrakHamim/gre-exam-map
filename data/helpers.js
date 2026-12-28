/* Small builders that keep the content files short.
   B = branch, L = leaf, q = practice question, qc = Quantitative Comparison, real = pointer to an official ETS question.
   q options: "one|two|three"; blanks are separated by " // ". Answers are letters, counted across all blanks. No options = show-answer question. */
const B=(id,t,sum,rules,kids)=>({id,t,sum,rules,kids});
const L=(id,t,what,need,how,trap,qs,extra)=>({id,t,what,need,do:how,trap,qs,...extra});
const q=(s,o,a,w,x)=>({s,o,a,w,...x});
const qc=(given,A,B_,a,w,x)=>({s:given,qa:A,qb:B_,a,w,...x});
const real=(ref,gist,a,w)=>({ref,gist,a,w});

/* Practice Book for the Paper-delivered GRE General Test (ETS): section.question -> [page, % who answered correctly] */
const BOOK={"2.1":[18,60],"2.2":[18,75],"2.3":[19,60],"2.4":[19,76],"2.5":[20,22],"2.6":[21,26],"2.7":[22,67],"2.8":[22,82],"2.9":[22,26],"2.10":[23,65],"2.11":[23,67],"2.12":[24,43],"2.13":[24,72],"2.14":[25,53],"2.15":[25,50],
"3.1":[27,57],"3.2":[27,49],"3.3":[28,43],"3.4":[28,80],"3.5":[28,59],"3.6":[29,69],"3.7":[30,58],"3.8":[30,76],"3.9":[30,53],"3.10":[31,36],"3.11":[31,89],"3.12":[31,50],"3.13":[32,62],"3.14":[32,33],"3.15":[33,90],"3.16":[34,60],"3.17":[34,23],"3.18":[35,81],"3.19":[35,20],"3.20":[36,19],
"4.1":[38,76],"4.2":[38,72],"4.3":[39,61],"4.4":[39,51],"4.5":[40,27],"4.6":[42,87],"4.7":[42,60],"4.8":[43,63],"4.9":[43,50],"4.10":[43,47],"4.11":[44,43],"4.12":[44,59],"4.13":[44,34],"4.14":[44,26],"4.15":[45,44],
"5.1":[47,85],"5.2":[47,63],"5.3":[48,60],"5.4":[48,55],"5.5":[49,47],"5.6":[49,50],"5.7":[49,24],"5.8":[51,88],"5.9":[51,71],"5.10":[51,67],"5.11":[52,64],"5.12":[52,73],"5.13":[53,78],"5.14":[53,36],"5.15":[53,47],"5.16":[54,41],"5.17":[54,61],"5.18":[55,40],"5.19":[55,38],"5.20":[55,24]};
const PDF={book:"https://www.ets.org/content/dam/ets-india/pdfs/gre/paper-delivered-test-practice-book.pdf",
sample:"https://www.ets.org/content/dam/ets-org/pdfs/gre/gre-sample-questions.pdf",
pool:"https://www.ets.org/pdfs/gre/issue-pool.pdf",math:"https://www.ets.org/pdfs/gre/gre-math-review.pdf"};

/* Figures, as plain HTML/SVG */
const tbl=(head,rows)=>`<div class="fig scroll"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const bars=(title,rows,max,unit='')=>`<div class="fig"><p>${title}</p>${rows.map(([l,v])=>`<div class="bar"><span>${l}</span><i><u style="width:${v/max*100}%"></u></i><b>${v}${unit}</b></div>`).join('')}</div>`;
const svg=(w,h,inner,label)=>`<div class="fig"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg></div>`;
const pie=(title,rows)=>{let a=0;const P=(p,r)=>[(80+r*Math.sin(p*2*Math.PI)).toFixed(1),(80-r*Math.cos(p*2*Math.PI)).toFixed(1)];
 return `<div class="fig"><p>${title}</p><svg viewBox="0 0 160 160" role="img" aria-label="${title}">${rows.map(([l,v])=>{const s=P(a,74),m=P(a+v/200,46);a+=v/100;const e=P(a,74);return `<path d="M80 80L${s}A74 74 0 ${v>50?1:0} 1 ${e}Z"/><text x="${m[0]}" y="${m[1]}">${l}</text><text x="${m[0]}" y="${+m[1]+11}">${v}%</text>`}).join('')}</svg></div>`};
