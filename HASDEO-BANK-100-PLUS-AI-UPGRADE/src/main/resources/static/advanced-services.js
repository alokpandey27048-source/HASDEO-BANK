/* HASDEO BANK — 100+ useful educational banking tools. All figures are illustrative. */
(function(){
  const groups = [
    ['Account & Profile','Account profile review|Account type guide|Account opening checklist|Nominee information guide|Address update checklist|Contact detail checklist|Account status explainer|Dormant account explainer|Account safety checklist|Document readiness checklist'],
    ['Money Planning','Monthly budget planner|Needs and wants planner|Expense tracker|Spending category planner|Emergency fund planner|Savings target calculator|Savings timeline calculator|Monthly surplus calculator|Bill calendar planner|Personal finance checklist'],
    ['Savings & Interest','Simple interest calculator|Compound interest calculator|Recurring deposit estimator|Fixed deposit estimator|Savings growth projection|Goal-based savings planner|Interest rate comparison|Inflation impact explainer|Real return calculator|Savings habit tracker'],
    ['Loans & Credit Learning','Loan EMI estimator|Loan repayment planner|Total interest estimator|Loan affordability checker|Debt-to-income calculator|Prepayment impact estimator|Credit score learning guide|Credit report checklist|Responsible borrowing guide|Loan document checklist'],
    ['Cards & Payments Safety','Card safety checklist|Lost card response guide|Online payment safety guide|UPI safety guide|QR payment safety guide|Autopay checklist|Subscription audit|Payment failure checklist|Refund follow-up guide|Charge dispute preparation'],
    ['Transfers & Transactions','Transfer readiness checklist|Beneficiary verification guide|Transaction reference guide|Pending transfer guide|Failed transfer guide|Duplicate debit response|Transaction timeline guide|Receipt organizer|Monthly statement guide|Reconciliation checklist'],
    ['Digital Banking Help','Login troubleshooting|Password hygiene guide|Two-step security guide|Session safety guide|Browser troubleshooting|Mobile banking safety|Phishing awareness guide|Fake support detection|Safe public Wi-Fi guide|Privacy settings checklist'],
    ['Deposits & Documents','Deposit record guide|Cash flow planner|Bank statement glossary|Interest certificate explainer|KYC document checklist|PAN information guide|Nominee document guide|Address proof guide|Document expiry tracker|Record keeping checklist'],
    ['Business & Everyday','Small business cashflow planner|Invoice payment tracker|Vendor payment checklist|Salary budget planner|Freelance income planner|School fee planner|Travel budget planner|Household bill planner|Shared expense splitter|Purchase savings planner'],
    ['Learning & Support','Banking terms glossary|RBI awareness guide|Deposit insurance explainer|Customer rights guide|Complaint preparation guide|Bank visit checklist|Financial goal review|Money habit assessment|Fraud reporting preparation|HASDEO Help AI assistant']
  ];
  const icons=['▦','◷','◎','◇','▣','⇄','⌘','▤','↗','✦'];
  const descriptions={
    'Loan EMI estimator':'Estimate an illustrative monthly instalment from principal, annual rate and duration.',
    'Simple interest calculator':'Calculate simple interest and maturity value for a learning example.',
    'Compound interest calculator':'Estimate compounding growth with a chosen frequency.',
    'Savings target calculator':'Work out an illustrative monthly saving needed to reach a target.',
    'Recurring deposit estimator':'Explore an approximate recurring-deposit growth example.',
    'Fixed deposit estimator':'Estimate simple or compounded deposit growth for learning.',
    'Shared expense splitter':'Split a shared expense evenly across a group.',
    'Monthly budget planner':'Create a practical monthly income and expense plan in this browser.',
    'Debt-to-income calculator':'Compare monthly debt payments with monthly income as an educational indicator.',
    'Inflation impact explainer':'See how an assumed inflation rate changes purchasing power over time.'
  };
  const items=[];
  groups.forEach((g,gi)=>g[1].split('|').forEach((title,idx)=>{
    const id='plus-'+String(items.length+1).padStart(3,'0');
    items.push({id,icon:icons[gi],kicker:`${String(items.length+17).padStart(3,'0')} / ${g[0].toUpperCase()}`,title,desc:descriptions[title]||`${title}. Get a clear explanation, practical checklist and safe next steps.`,category:g[0],index:items.length});
  }));
  // Add a searchable service directory to the existing dashboard without changing its layout.
  serviceDefinitions.push(...items);
  const baseOpenServiceWorkspace=openServiceWorkspace;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const calculatorIds=new Set(['Loan EMI estimator','Simple interest calculator','Compound interest calculator','Savings target calculator','Recurring deposit estimator','Fixed deposit estimator','Shared expense splitter','Debt-to-income calculator','Inflation impact explainer','Monthly surplus calculator','Real return calculator','Monthly budget planner']);
  const guideText={
    'Lost card response guide':'If a real card is lost, contact the card issuer immediately using the official app or the number printed on its official website. Ask them to block it, review recent activity and follow their dispute process. Never share OTP, PIN or CVV.',
    'Fake support detection':'Banks do not need your password, PIN, CVV or OTP over calls or chat. End suspicious calls and contact your bank through its official app, website or card statement.',
    'Failed transfer guide':'Check the transaction status in the official bank app and note the reference number. Avoid retrying repeatedly until the first attempt is clear. Contact the bank through official support if the debit is not reversed within its stated timeline.',
    'Phishing awareness guide':'Check the full website domain, avoid unexpected attachments, do not install remote-access apps at a caller’s request and never enter OTPs on links received in messages.',
    'Credit score learning guide':'A credit score is one input lenders may use. Review reports through an authorised credit bureau, correct inaccuracies with the bureau and lender, pay obligations on time and avoid applying for unnecessary credit.'
  };
  function calculatorMarkup(title){
    const fields = title==='Shared expense splitter' ? [['amount','Total amount (₹)','number'],['months','Number of people','number']] :
      title==='Loan EMI estimator' ? [['amount','Loan amount (₹)','number'],['rate','Annual interest rate (%)','number'],['months','Duration (months)','number']] :
      title==='Debt-to-income calculator' ? [['amount','Monthly debt payments (₹)','number'],['income','Monthly income (₹)','number']] :
      title==='Monthly budget planner' ? [['income','Monthly income (₹)','number'],['amount','Monthly expenses (₹)','number']] :
      title==='Savings target calculator' ? [['amount','Savings target (₹)','number'],['months','Months to save','number']] :
      title==='Inflation impact explainer' ? [['amount','Current amount (₹)','number'],['rate','Assumed annual inflation (%)','number'],['months','Years','number']] :
      title==='Simple interest calculator' ? [['amount','Principal (₹)','number'],['rate','Annual interest rate (%)','number'],['months','Time (years)','number']] :
      title==='Compound interest calculator'||title==='Fixed deposit estimator'||title==='Recurring deposit estimator' ? [['amount','Principal / monthly deposit (₹)','number'],['rate','Annual interest rate (%)','number'],['months','Duration (months)','number']] :
      [['income','Monthly income (₹)','number'],['amount','Monthly expenses (₹)','number']];
    return `<form class="plus-tool-form" id="plusToolForm">${fields.map(([id,label,type])=>`<label>${label}<input id="plus-${id}" type="${type}" min="0" step="0.01" required></label>`).join('')}<button class="gold-btn" type="submit">Calculate</button></form><div class="plus-result" id="plusResult" aria-live="polite">Enter values to calculate an illustrative estimate.</div>`;
  }
  function openPlus(item){
    const box=$('serviceWorkspace');$('serviceWorkspaceTitle').textContent=item.title;$('serviceWorkspaceSubtitle').textContent=item.desc;$('serviceWorkspaceIcon').textContent=item.icon;
    const isCalc=calculatorIds.has(item.title);
    const guide=guideText[item.title]||`${item.title} is an educational guide, not a service connected to an external bank. Use your own bank’s official website or app for account-specific actions. Keep passwords, PINs, OTPs, CVV, full card numbers and identity numbers private.`;
    let body=`<section class="workspace-panel"><span class="eyebrow">${esc(item.category)}</span><h3>What this service does</h3><p>${esc(item.desc)}</p></section>`;
    if(isCalc) body+=`<section class="workspace-panel"><h3>Interactive calculator</h3><p>All results are estimates for learning and planning, not bank quotations or financial advice.</p>${calculatorMarkup(item.title)}</section>`;
    else body+=`<section class="workspace-panel"><h3>Practical guidance</h3><p>${esc(guide)}</p><ul><li>Use only official bank channels for real account actions.</li><li>Keep a dated record of relevant references and documents.</li><li>Never disclose passwords, PINs, CVV or OTPs to anyone.</li></ul></section>`;
    body+=`<section class="workspace-panel"><h3>Need help with this?</h3><p>HASDEO Help AI can explain demo features and common banking concepts. For a real-bank issue, contact your actual bank through its verified official channel.</p><button class="gold-btn" id="plusAskAi" type="button">Ask HASDEO Help AI</button></section>`;
    $('serviceWorkspaceBody').innerHTML=body;box.classList.remove('hidden');document.body.style.overflow='hidden';
    const close=()=>{box.classList.add('hidden');document.body.style.overflow='';};$('closeServiceWorkspace').onclick=close;
    const form=$('plusToolForm');if(form)form.onsubmit=e=>{e.preventDefault();const v=id=>Number($('plus-'+id)?.value)||0;let result='';
      if(item.title==='Loan EMI estimator'){const p=v('amount'),r=v('rate')/1200,n=v('months');const emi=r===0?p/n:p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);result=`Estimated monthly instalment: ₹${emi.toLocaleString('en-IN',{maximumFractionDigits:2})}. Total repayment: ₹${(emi*n).toLocaleString('en-IN',{maximumFractionDigits:2})}.`;}
      else if(item.title==='Simple interest calculator'){const interest=v('amount')*v('rate')*v('months')/100;result=`Illustrative interest: ₹${interest.toLocaleString('en-IN',{maximumFractionDigits:2})}. Maturity value: ₹${(v('amount')+interest).toLocaleString('en-IN',{maximumFractionDigits:2})}.`;}
      else if(item.title==='Compound interest calculator'||item.title==='Fixed deposit estimator'){const n=v('months')/12,rate=v('rate')/100;const total=v('amount')*Math.pow(1+rate/4,4*n);result=`Illustrative maturity value: ₹${total.toLocaleString('en-IN',{maximumFractionDigits:2})}. Actual product rules, compounding and tax may differ.`;}
      else if(item.title==='Recurring deposit estimator'){const n=Math.max(1,v('months')),r=v('rate')/1200;const total=v('amount')*n*(1+r*(n+1)/2);result=`Approximate value: ₹${total.toLocaleString('en-IN',{maximumFractionDigits:2})}. This simplified estimate is not a bank quote.`;}
      else if(item.title==='Shared expense splitter'){const people=Math.max(1,Math.floor(v('months')));result=`Each person pays: ₹${(v('amount')/people).toLocaleString('en-IN',{maximumFractionDigits:2})}.`;}
      else if(item.title==='Debt-to-income calculator'){const ratio=v('income')?v('amount')/v('income')*100:0;result=`Debt-to-income ratio: ${ratio.toFixed(1)}%. This is an educational indicator; lenders use different criteria.`;}
      else if(item.title==='Monthly budget planner'){result=`Monthly amount remaining: ₹${(v('income')-v('amount')).toLocaleString('en-IN',{maximumFractionDigits:2})}. Consider planning for essential costs and a realistic savings buffer.`;}
      else if(item.title==='Savings target calculator'){const months=Math.max(1,v('months'));result=`Suggested monthly saving: ₹${(v('amount')/months).toLocaleString('en-IN',{maximumFractionDigits:2})}, excluding interest.`;}
      else if(item.title==='Inflation impact explainer'){const years=v('months'),future=v('amount')/Math.pow(1+v('rate')/100,years);result=`At the assumed inflation rate, today's ₹${v('amount').toLocaleString('en-IN')} may have purchasing power similar to ₹${future.toLocaleString('en-IN',{maximumFractionDigits:2})} after ${years} years.`;}
      else {result=`Monthly surplus: ₹${(v('income')-v('amount')).toLocaleString('en-IN',{maximumFractionDigits:2})}.`;}
      $('plusResult').textContent=result;
    };
    const ask=$('plusAskAi');if(ask)ask.onclick=()=>{close();document.querySelector('#support').scrollIntoView({behavior:'smooth'});$('supportAiQuestion').value=`Please explain ${item.title} and help me understand the steps.`;$('supportAiQuestion').focus();};
  }
  openServiceWorkspace=function(id){const item=items.find(x=>x.id===id);if(item)openPlus(item);else baseOpenServiceWorkspace(id);};
  const oldRender=renderDashboardServices;
  renderDashboardServices=function(){oldRender();const grid=$('dashboardServiceGrid');if(!grid||grid.dataset.plusSearch==='yes')return;grid.dataset.plusSearch='yes';const search=document.createElement('input');search.className='plus-service-search';search.type='search';search.placeholder='Search 100+ services…';search.setAttribute('aria-label','Search services');grid.parentElement.insertBefore(search,grid);search.addEventListener('input',()=>{const q=search.value.toLowerCase();grid.querySelectorAll('[data-open-service]').forEach(card=>{card.classList.toggle('hidden',!card.textContent.toLowerCase().includes(q));});});};
  // Extend public service cards with a direct link to the complete signed-in catalogue.
  const section=document.querySelector('#services .service-grid');if(section){const note=document.createElement('p');note.className='plus-service-note';note.textContent='100+ additional educational tools and practical guides are available in the signed-in service dashboard.';section.after(note);}
})();
