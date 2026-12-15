/* ================= BUS2105 · Microeconomics · practice problems with new numbers (v198) =================
   Same shapes as the real finals (tax and subsidy, price controls, elasticity, cost table and shutdown, payoff matrix, monopoly),
   but the numbers are generated from a fixed seed, so every problem is new and every answer is computed. Ids start with gv-.
   MGIDS lists the ids per exam-drill type; lmexam.js weaves them between the real problems. */
{
 const mb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const RI=(g,lo,hi)=>lo+Math.floor(g()*(hi-lo+1)),PK=(g,a)=>a[Math.floor(g()*a.length)];
 const r2=v=>Math.round(v*100)/100,f2=v=>String(r2(v)),f1=v=>String(Math.round(v*10)/10);
 const K=(id,title,stem,parts,expl,min)=>({id,t:'calc',min:min||parts.length,sec:'Practice',title,stem:Array.isArray(stem)?stem:[stem],parts,expl});
 const G=(id,title,stem,cols,rows,tol,expl,min)=>({id,t:'grid',min:min||3,sec:'Practice',title,stem:Array.isArray(stem)?stem:[stem],cols,rows,tol,expl});
 const T=rows=>({rows});
 const Q=(l,n,x,o)=>Object.assign({l,n,x},o||{});
 const O=(l,key,opts,x)=>({l,key,opts,x});
 const GV=[],IDS={sd:[],pc:[],gt:[],mo:[]};
 const add=(ty,ex)=>{GV.push(ex);IDS[ty].push(ex.id)};
 /* linear market: Qd = a - bP, Qs = cP - d */
 const market=g=>{for(let k=0;k<500;k++){const b=PK(g,[20,30,40,50,60,80]),c=PK(g,[20,30,40,50,60,80,100]);if(b===c)continue;const P0=RI(g,3,8),Q0=RI(g,5,20)*20,a=Q0+b*P0,d=c*P0-Q0;if(d<=0||d/c>P0-2)continue;return {a,b,c,d,P0,Q0}}};
 const mstem=m=>['Demand: Q = '+m.a+' − '+m.b+'P. Supply: Q = '+m.c+'P − '+m.d+' (nothing is supplied below $'+f2(m.d/m.c)+'). Round to 2 decimals where needed.'];
 /* ---------- tax ---------- */
 const genTax=n=>{const g=mb(1000+n);for(;;){const m=market(g),t=PK(g,[0.5,0.75,1,1.5]),{a,b,c,d,P0,Q0}=m,Pb=(a+d+c*t)/(b+c),Ps=Pb-t,Q1=a-b*Pb;if(Q1<=5||Ps<=d/c+0.1)continue;
  const bb=Pb-P0,sb=P0-Ps,dwl=0.5*t*(Q0-Q1),rev=t*Q1,more=c>b?'Buyers (demand is less elastic)':'Sellers (supply is less elastic)';
  const opts=['Buyers (demand is less elastic)','Sellers (supply is less elastic)','Equally'];
  return K('gv-tax-'+n,'Practice · Tax: price, quantity, incidence, revenue, deadweight loss (new numbers '+n+')',[...mstem(m),'The government puts a tax of $'+t+' per unit on sellers.'],[
   Q('(a) No tax: price ($)',P0,'Qd = Qs: '+a+' − '+b+'P = '+c+'P − '+d+' gives P = '+P0+'.',{pre:'$',tol:.01}),
   Q('(a) No tax: quantity',Q0,'Q = '+a+' − '+b+' × '+P0+' = '+Q0+'.'),
   Q('(b) Price paid by buyers ($)',r2(Pb),'Sellers keep P − '+t+': Qs = '+c+'(P − '+t+') − '+d+'. Set it equal to Qd: P = '+f2(Pb)+'.',{pre:'$',tol:.01}),
   Q('(b) Price received by sellers ($)',r2(Ps),Pb.toFixed(2)+' − '+t+'.',{pre:'$',tol:.01}),
   Q('(b) Quantity sold',r2(Q1),'Qd = '+a+' − '+b+' × '+f2(Pb)+' = '+f2(Q1)+'.',{tol:Math.max(.05,Q1*.005)}),
   Q('(c) Tax revenue ($)',r2(rev),'Tax × quantity = '+t+' × '+f2(Q1)+'.',{pre:'$',tol:Math.max(.05,rev*.006)}),
   Q('(c) Buyers pay per unit ($)',r2(bb),'Price paid with tax − price without tax = '+f2(Pb)+' − '+P0+'.',{pre:'$',tol:.01}),
   Q('(c) Sellers pay per unit ($)',r2(sb),'Price without tax − price received = '+P0+' − '+f2(Ps)+'. The two shares add up to the tax.',{pre:'$',tol:.01}),
   O('(c) Who pays more of the tax?',more,opts,'The less elastic side pays more. Here the buyers’ share is '+f2(bb)+' and the sellers’ share is '+f2(sb)+'.'),
   Q('(d) Deadweight loss ($)',r2(dwl),'½ × tax × fall in quantity = ½ × '+t+' × ('+Q0+' − '+f2(Q1)+').',{pre:'$',tol:Math.max(.05,dwl*.01)}),
   O('(e) The government says: “this tax raises revenue, so it is efficient”. Do you agree?','No: the deadweight loss is a cost that nobody receives, so total surplus falls',['No: the deadweight loss is a cost that nobody receives, so total surplus falls','Yes: the revenue is bigger than any loss','Yes: buyers and sellers share it equally'],'The revenue goes to the government, but trades that would have helped both sides disappear. This is the deadweight loss ('+f2(dwl)+'), so the tax is not efficient. Say the DWL is smaller when demand and supply are less elastic.')
  ],'Steps: equilibrium without tax; shift supply up by the tax; solve; seller price = buyer price − tax; revenue; shares; deadweight loss = ½ × tax × lost quantity.',15)}};
 /* ---------- subsidy ---------- */
 const genSub=n=>{const g=mb(2000+n);for(;;){const m=market(g),s=PK(g,[0.5,1,1.5]),{a,b,c,d,P0,Q0}=m,Pb=(a+d-c*s)/(b+c),Q1=a-b*Pb;if(Pb<=1||Q1<=Q0)continue;
  const dwl=0.5*s*(Q1-Q0),cost=s*Q1;
  return K('gv-sub-'+n,'Practice · Subsidy: price, quantity, cost, deadweight loss (new numbers '+n+')',[...mstem(m),'The government pays sellers a subsidy of $'+s+' per unit. There is no externality.'],[
   Q('(a) No subsidy: price ($)',P0,'Qd = Qs gives P = '+P0+'.',{pre:'$',tol:.01}),
   Q('(a) No subsidy: quantity',Q0,'Q = '+Q0+'.'),
   Q('(b) Price paid by buyers ($)',r2(Pb),'Sellers receive P + '+s+': Qs = '+c+'(P + '+s+') − '+d+'. Set equal to Qd: P = '+f2(Pb)+'.',{pre:'$',tol:.01}),
   Q('(b) Price received by sellers ($)',r2(Pb+s),f2(Pb)+' + '+s+'.',{pre:'$',tol:.01}),
   Q('(b) Quantity sold',r2(Q1),'Qd = '+a+' − '+b+' × '+f2(Pb)+'.',{tol:Math.max(.05,Q1*.005)}),
   Q('(c) Cost to the government ($)',r2(cost),'Subsidy × quantity = '+s+' × '+f2(Q1)+'.',{pre:'$',tol:Math.max(.05,cost*.006)}),
   O('(d) Is the subsidised quantity efficient?','No: marginal social cost is above marginal social benefit, so there is overproduction',['No: marginal social cost is above marginal social benefit, so there is overproduction','Yes: more is always better','No: there is underproduction'],'With no externality the free market quantity was efficient. The subsidy pushes output beyond it: buyers value the last unit at '+f2(Pb)+' while it costs '+f2(Pb+s)+' to make.'),
   Q('(d) Deadweight loss ($)',r2(dwl),'½ × subsidy × extra quantity = ½ × '+s+' × ('+f2(Q1)+' − '+Q0+').',{pre:'$',tol:Math.max(.05,dwl*.01)})
  ],'Steps: equilibrium; shift supply down by the subsidy; solve; sellers receive price + subsidy; cost = subsidy × quantity; deadweight loss = ½ × subsidy × extra quantity.',12)}};
 /* ---------- price control ---------- */
 const genCtl=n=>{const g=mb(3000+n);for(;;){const m=market(g),{a,b,c,d,P0,Q0}=m,ceil=g()<.5,dl=PK(g,[1,1.5,2]);
  if(ceil){const Pc=P0-dl;if(Pc<=d/c+0.2)continue;const Qs=c*Pc-d,Qd=a-b*Pc,Pd=(a-Qs)/b,dwl=0.5*(Q0-Qs)*(Pd-Pc);if(Qd<=Qs)continue;
   return K('gv-ctl-'+n,'Practice · Price ceiling: shortage and deadweight loss (new numbers '+n+')',[...mstem(m),'The government sets a maximum price of $'+f2(Pc)+'.'],[
    Q('(a) Free-market price ($)',P0,'Qd = Qs gives P = '+P0+'.',{pre:'$',tol:.01}),
    Q('(a) Free-market quantity',Q0,'Q = '+Q0+'.'),
    Q('(b) Quantity demanded at the ceiling',r2(Qd),a+' − '+b+' × '+f2(Pc)+'.',{tol:Math.max(.05,Qd*.005)}),
    Q('(b) Quantity supplied at the ceiling',r2(Qs),c+' × '+f2(Pc)+' − '+d+'.',{tol:Math.max(.05,Qs*.005)}),
    Q('(b) Quantity actually traded',r2(Qs),'The short side decides: the smaller of Qd and Qs, here Qs.',{tol:Math.max(.05,Qs*.005)}),
    Q('(c) Shortage',r2(Qd-Qs),f2(Qd)+' − '+f2(Qs)+'.',{tol:Math.max(.05,(Qd-Qs)*.006)}),
    Q('(d) Demand price at the traded quantity ($)',r2(Pd),'Q = '+a+' − '+b+'P gives P = ('+a+' − '+f2(Qs)+') ÷ '+b+'.',{pre:'$',tol:.02}),
    O('(e) Who gains and who loses?','Buyers who find a unit gain; sellers lose; some trades disappear (deadweight loss)',['Buyers who find a unit gain; sellers lose; some trades disappear (deadweight loss)','All buyers gain, sellers are unaffected','Sellers gain, buyers lose'],'Some buyers get a lower price, but the shortage means others cannot buy. Sellers get less. Total surplus falls.'),
    Q('(e) Deadweight loss ($)',r2(dwl),'½ × (lost quantity) × (demand price − supply price at the traded quantity) = ½ × ('+Q0+' − '+f2(Qs)+') × ('+f2(Pd)+' − '+f2(Pc)+').',{pre:'$',tol:Math.max(.05,dwl*.015)})
   ],'Binding ceiling: traded quantity = quantity supplied. Shortage = Qd − Qs. Deadweight loss = ½ × lost quantity × gap between the demand price and the supply price at the traded quantity.',15)}
  const Pf=P0+dl,Qd=a-b*Pf,Qs=c*Pf-d;if(Qd<=5||Qs<=Qd)continue;const Ps=(Qd+d)/c,dwl=0.5*(Q0-Qd)*(Pf-Ps);
  return K('gv-ctl-'+n,'Practice · Price floor: surplus and deadweight loss (new numbers '+n+')',[...mstem(m),'The government sets a minimum price of $'+f2(Pf)+'.'],[
   Q('(a) Free-market price ($)',P0,'Qd = Qs gives P = '+P0+'.',{pre:'$',tol:.01}),
   Q('(a) Free-market quantity',Q0,'Q = '+Q0+'.'),
   Q('(b) Quantity demanded at the floor',r2(Qd),a+' − '+b+' × '+f2(Pf)+'.',{tol:Math.max(.05,Qd*.005)}),
   Q('(b) Quantity supplied at the floor',r2(Qs),c+' × '+f2(Pf)+' − '+d+'.',{tol:Math.max(.05,Qs*.005)}),
   Q('(b) Quantity actually traded',r2(Qd),'The short side decides: the smaller of Qd and Qs, here Qd.',{tol:Math.max(.05,Qd*.005)}),
   Q('(c) Surplus (unsold units)',r2(Qs-Qd),f2(Qs)+' − '+f2(Qd)+'.',{tol:Math.max(.05,(Qs-Qd)*.006)}),
   Q('(d) Supply price at the traded quantity ($)',r2(Ps),'Q = '+c+'P − '+d+' gives P = ('+f2(Qd)+' + '+d+') ÷ '+c+'.',{pre:'$',tol:.02}),
   O('(e) Who gains and who loses?','Sellers who sell gain; buyers lose; some trades disappear (deadweight loss)',['Sellers who sell gain; buyers lose; some trades disappear (deadweight loss)','All sellers gain, buyers are unaffected','Buyers gain, sellers lose'],'Sellers who still sell get a higher price. Buyers pay more and buy less. Sellers who cannot sell lose too. Total surplus falls.'),
   Q('(e) Deadweight loss ($)',r2(dwl),'½ × ('+Q0+' − '+f2(Qd)+') × ('+f2(Pf)+' − '+f2(Ps)+').',{pre:'$',tol:Math.max(.05,dwl*.015)})
  ],'Binding floor: traded quantity = quantity demanded. Surplus = Qs − Qd. Deadweight loss = ½ × lost quantity × gap between the demand price and the supply price at the traded quantity.',15)}};
 /* ---------- elasticity ---------- */
 const genEl=n=>{const g=mb(4000+n);for(;;){const P1=PK(g,[4,5,6,8,10,12]),P2=P1+PK(g,[1,2,2,3,4]),Q1=RI(g,4,18)*5,Q2=Q1-RI(g,1,Math.floor(Q1/5))*PK(g,[2,3,5]);if(Q2<=0||Q2>=Q1)continue;
  const dq=(Q1-Q2)/((Q1+Q2)/2)*100,dp=(P2-P1)/((P1+P2)/2)*100,E=dq/dp;if(Math.abs(E-1)<.08)continue;
  const I1=PK(g,[2000,3000,4000,5000]),I2=I1+PK(g,[400,500,600,1000]),Z=PK(g,[40,50,60,80,100]),sg=PK(g,[1,1,-1,1]),Y2=sg>0?Z+RI(g,2,Math.round(Z*.5)):Z-RI(g,2,Math.round(Z*.25)),
   di=(Y2-Z)/((Z+Y2)/2)*100,dI=(I2-I1)/((I1+I2)/2)*100,EI=di/dI;if(Math.abs(EI)<.05||Math.abs(EI-1)<.08)continue;
  const el=E>1,TR1=P1*Q1,TR2=P2*Q2;
  return K('gv-el-'+n,'Practice · Elasticity by the midpoint method, total revenue, income elasticity (new numbers '+n+')',['Round to 1 or 2 decimals. When the price of a good rises from $'+P1+' to $'+P2+', the quantity demanded falls from '+Q1+' to '+Q2+' units per day. Use the midpoint method.','When consumer income rises from $'+I1+' to $'+I2+' per month, the quantity demanded of the good changes from '+Z+' to '+Y2+' units per month.'],[
   Q('(a) % change in quantity (%)',Math.round(dq*10)/10,'('+Q1+' − '+Q2+') ÷ (('+Q1+' + '+Q2+') ÷ 2) = '+f1(dq)+'%.',{tol:.15}),
   Q('(a) % change in price (%)',Math.round(dp*10)/10,'('+P2+' − '+P1+') ÷ (('+P1+' + '+P2+') ÷ 2) = '+f1(dp)+'%.',{tol:.15}),
   Q('(a) Price elasticity (absolute value)',r2(E),f1(dq)+' ÷ '+f1(dp)+' = '+f2(E)+'.',{tol:.02})
  ].concat([
   O('(a) Demand is',el?'Elastic (E above 1)':'Inelastic (E below 1)',['Elastic (E above 1)','Inelastic (E below 1)','Unit elastic (E = 1)'],'E = '+f2(E)+(el?' is above 1: elastic.':' is below 1: inelastic.')),
   Q('(b) Total revenue before ($)',TR1,'P × Q = '+P1+' × '+Q1+'.',{pre:'$'}),
   Q('(b) Total revenue after ($)',TR2,'P × Q = '+P2+' × '+Q2+'.',{pre:'$'}),
   O('(b) The price rise made total revenue',TR2>TR1?'Rise':'Fall',['Rise','Fall','Stay the same'],el?'Demand is elastic: quantity falls by a larger percentage than price rises, so revenue falls.':'Demand is inelastic: quantity falls by a smaller percentage than price rises, so revenue rises.'),
   Q('(c) Income elasticity (can be negative)',r2(EI),'%Δ quantity = ('+Y2+' − '+Z+') ÷ (('+Z+' + '+Y2+') ÷ 2) = '+f1(di)+'%. %Δ income = ('+I2+' − '+I1+') ÷ (('+I1+' + '+I2+') ÷ 2) = '+f1(dI)+'%. Ratio = '+f2(EI)+'.',{signed:true,tol:.03}),
   O('(c) The good is',EI<0?'Inferior (negative)':(EI>1?'A normal luxury (above 1)':'A normal necessity (0 to 1)'),['Inferior (negative)','A normal necessity (0 to 1)','A normal luxury (above 1)'],'Below 0: inferior. Between 0 and 1: normal necessity. Above 1: luxury.')
  ]),'Midpoint: change ÷ average, for quantity and for price. E above 1 elastic. Price up with elastic demand: revenue falls. Income elasticity: below 0 inferior, 0 to 1 necessity, above 1 luxury.',12)}};
 /* ---------- perfect competition: cost table, then decisions ---------- */
 const genPc=n=>{const g=mb(5000+n);for(let tries=0;tries<400;tries++){const k=PK(g,[2,3]),mc=[RI(g,9,14)];for(let i=1;i<6;i++){mc.push(i<k?mc[i-1]-RI(g,1,3):(i===k?mc[i-1]+RI(g,0,2):mc[i-1]+RI(g,1,3)+(i-k)*2))}
  if(mc.some(v=>v<3))continue;const FC=PK(g,[10,12,15,16,20,24]),VC=[],AVC=[],ATC=[];let s=0;mc.forEach((m,i)=>{s+=m;VC.push(s);AVC.push(s/(i+1));ATC.push((FC+s)/(i+1))});
  const mA=Math.min(...AVC),mT=Math.min(...ATC),iA=AVC.indexOf(mA),iT=ATC.indexOf(mT);if(AVC.filter(v=>Math.abs(v-mA)<1e-9).length>1||ATC.filter(v=>Math.abs(v-mT)<1e-9).length>1)continue;
  const P=Math.floor(mA)-PK(g,[1,0,0])+PK(g,[0,1,2,3,3]);if(P<3)continue;
  const pr=[-FC];for(let q=1;q<=6;q++)pr.push(P*q-FC-VC[q-1]);const best=Math.max(...pr);if(pr.filter(v=>Math.abs(v-best)<1e-9).length>1)continue;const qs=pr.indexOf(best);
  const rows=mc.map((m,i)=>[i+1,VC[i],m,r2(AVC[i]),r2(ATC[i])]);
  const gt=G('gv-pcg-'+n,'Practice · Cost table: MC, AVC and ATC (new numbers '+n+')','A price-taking firm has a fixed cost of $'+FC+' per hour. Complete the table: marginal cost, average variable cost and average total cost.',
   [{h:'Output',g:true},{h:'Variable cost ($)',g:true},{h:'Marginal cost ($)'},{h:'Average variable cost ($)'},{h:'Average total cost ($)'}],rows,0.02,
   'MC = change in variable cost. AVC = VC ÷ Q. ATC = (FC + VC) ÷ Q. MC cuts AVC and ATC at their minimum points: AVC is lowest at '+(iA+1)+' units ('+f2(mA)+') and ATC at '+(iT+1)+' units ('+f2(mT)+').',8);
  const dec=qs===0?'Shut down':(best>0?'Produce and make a profit':'Produce and make a loss'),lr=P>mT+1e-9?'Enter: P is above minimum ATC':(P<mT-1e-9?'Exit: P is below minimum ATC':'Stay: P equals minimum ATC');
  const tb=T([['Output (units per hour)',...rows.map(r=>String(r[0]))],['Variable cost ($ per hour)',...VC.map(String)]]);
  const kx=K('gv-pck-'+n,'Practice · Shutdown, profit and the long run (new numbers '+n+')',['A price-taking firm has a fixed cost of $'+FC+' per hour. Variable cost is in the table. The market price is $'+P+'.',tb],[
   Q('(a) Marginal cost of the 2nd unit ($)',mc[1],'MC = VC(2) − VC(1) = '+VC[1]+' − '+VC[0]+'.',{pre:'$'}),
   Q('(a) Shutdown price = minimum AVC ($)',r2(mA),'AVC = VC ÷ Q for each unit; the lowest is '+f2(mA)+' at '+(iA+1)+' units.',{pre:'$',tol:.02}),
   Q('(b) Profit-maximising output (units)',qs,'Compare profit = P × Q − FC − VC for every output (and −FC if it shuts down). The best is at '+qs+' units.'),
   Q('(b) Profit ($, a loss is negative)',r2(best),qs===0?'It shuts down, so it loses its fixed cost: −'+FC+'.':'P × Q − FC − VC = '+P+' × '+qs+' − '+FC+' − '+VC[qs-1]+'.',{pre:'$',signed:true,tol:.02}),
   O('(b) What does the firm do?',dec,['Produce and make a profit','Produce and make a loss','Shut down'],'Shut down if P is below minimum AVC. Otherwise produce where P = MC; the result is a profit if P is above ATC at that output and a loss if not.'),
   Q('(c) Minimum ATC ($)',r2(mT),'ATC = (FC + VC) ÷ Q; the lowest is '+f2(mT)+' at '+(iT+1)+' units.',{pre:'$',tol:.02}),
   O('(c) In the long run firms in this market will',lr,['Enter: P is above minimum ATC','Exit: P is below minimum ATC','Stay: P equals minimum ATC'],'Long-run profit is zero: price is pushed to minimum ATC by entry (if there is profit) or exit (if there is a loss).')
  ],'Shutdown price = minimum AVC. At a higher price, produce where P = MC (compare profit for each output in a table). Long run: entry or exit until P = minimum ATC and profit is zero.',10);
  return [gt,kx]}};
 /* ---------- game theory: 2 x 2 ---------- */
 const genGt=n=>{const g=mb(6000+n);const nm=PK(g,[['High price','Low price'],['Advertise','Do not advertise'],['High output','Low output'],['Invest','Do not invest']]),F=['Firm A','Firm B'];
  for(let tries=0;tries<2000;tries++){const M=[[0,0],[0,0]].map(()=>[0,0].map(()=>[RI(g,0,9),RI(g,0,9)]));
   // M[i][j] = [payoff A, payoff B] when A plays i, B plays j
   const brA=j=>M[0][j][0]>M[1][j][0]?0:(M[0][j][0]<M[1][j][0]?1:-1),brB=i=>M[i][0][1]>M[i][1][1]?0:(M[i][0][1]<M[i][1][1]?1:-1);
   if([0,1].some(j=>brA(j)<0)||[0,1].some(i=>brB(i)<0))continue;
   const ne=[];for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(brA(j)===i&&brB(i)===j)ne.push([i,j]);if(ne.length!==1)continue;const [ni,nj]=ne[0];
   const domA=brA(0)===brA(1)?brA(0):-1,domB=brB(0)===brB(1)?brB(0):-1;
   const better=[];for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(M[i][j][0]>M[ni][nj][0]&&M[i][j][1]>M[ni][nj][1])better.push([i,j]);
   const cell=(i,j)=>F[0]+': '+nm[i]+', '+F[1]+': '+nm[j],lab=(i,j)=>'('+M[i][j][0]+', '+M[i][j][1]+')';
   const mat=T([['',F[1]+': '+nm[0],F[1]+': '+nm[1]],[F[0]+': '+nm[0],lab(0,0),lab(0,1)],[F[0]+': '+nm[1],lab(1,0),lab(1,1)]]);
   const o2=nm,dopt=[nm[0],nm[1],'None'];
   const cells=[cell(0,0),cell(0,1),cell(1,0),cell(1,1)],ys=c=>'Yes: '+c+' (a prisoners’ dilemma)';
   const bi=better.length?cell(better[0][0],better[0][1]):null,others=cells.filter(c=>c!==bi&&c!==cell(ni,nj));
   const dkey=better.length?ys(bi):'No',dopts=better.length?[ys(bi),ys(others[0]),'No']:['No',ys(others[0]),ys(others[1])];
   return K('gv-gt-'+n,'Practice · Payoff matrix: best replies, dominant strategy, Nash equilibrium (new numbers '+n+')',['Two firms choose at the same time. In each cell the first number is the payoff of Firm A and the second is the payoff of Firm B (profit in $ million).',mat],[
    O('(a) If Firm B chooses "'+nm[0]+'", Firm A’s best reply is',nm[brA(0)],o2,'Compare A’s payoffs in the first column: '+M[0][0][0]+' against '+M[1][0][0]+'.'),
    O('(a) If Firm B chooses "'+nm[1]+'", Firm A’s best reply is',nm[brA(1)],o2,'Compare A’s payoffs in the second column: '+M[0][1][0]+' against '+M[1][1][0]+'.'),
    O('(a) If Firm A chooses "'+nm[0]+'", Firm B’s best reply is',nm[brB(0)],o2,'Compare B’s payoffs in the first row: '+M[0][0][1]+' against '+M[0][1][1]+'.'),
    O('(a) If Firm A chooses "'+nm[1]+'", Firm B’s best reply is',nm[brB(1)],o2,'Compare B’s payoffs in the second row: '+M[1][0][1]+' against '+M[1][1][1]+'.'),
    O('(b) Firm A’s dominant strategy',domA<0?'None':nm[domA],dopt,domA<0?'A’s best reply changes with B’s choice, so A has no dominant strategy.':'The same choice is the best reply whatever B does.'),
    O('(b) Firm B’s dominant strategy',domB<0?'None':nm[domB],dopt,domB<0?'B’s best reply changes with A’s choice, so B has no dominant strategy.':'The same choice is the best reply whatever A does.'),
    O('(c) The Nash equilibrium is',cell(ni,nj),cells,'The cell where both payoffs are best replies: '+lab(ni,nj)+'.'),
    Q('(c) A’s payoff at the Nash equilibrium',M[ni][nj][0],'Read cell '+lab(ni,nj)+'.'),
    Q('(c) B’s payoff at the Nash equilibrium',M[ni][nj][1],'Read cell '+lab(ni,nj)+'.'),
    O('(d) Is there a cell where both firms are better off than at the Nash equilibrium?',dkey,dopts,better.length?'In '+lab(better[0][0],better[0][1])+' both earn more than at the equilibrium '+lab(ni,nj)+', but it is not stable: each firm gains by changing alone.':'No other cell gives both firms more than the equilibrium.')
   ],'Underline each player’s best payoff for every choice of the rival. The cell with both underlined is the Nash equilibrium. A dominant strategy is the best reply whatever the rival does.',10)}};
 /* ---------- monopoly, straight-line demand ---------- */
 const genMo=n=>{const g=mb(7000+n);const b=PK(g,[1,2,3,4]),k=RI(g,5,20),c=PK(g,[5,10,15,20]),F=PK(g,[0,0,50,100,200]),a=c+2*b*k,Qm=k,Pm=a-b*k,prof=(Pm-c)*Qm-F,Qc=2*k,dwl=0.5*(Pm-c)*(Qc-Qm),cs=0.5*b*Qm*Qm,qx=RI(g,2,Math.floor(a/(2*b))-1),mrx=a-2*b*qx;
  return K('gv-mo-'+n,'Practice · Monopoly with a straight-line demand curve (new numbers '+n+')',['Demand: P = '+a+' − '+b+'Q. Marginal cost is constant at $'+c+'.'+(F?' Fixed cost is $'+F+'.':' There is no fixed cost.')],[
   Q('Marginal revenue at Q = '+qx+' ($): MR = '+a+' − '+(2*b)+'Q',mrx,'The MR line has the same intercept and twice the slope: '+a+' − '+(2*b)+' × '+qx+'.',{pre:'$',tol:.01}),
   Q('Monopoly output (single price)',Qm,'MR = MC: '+a+' − '+(2*b)+'Q = '+c+' gives Q = '+Qm+'.'),
   Q('Monopoly price ($)',Pm,'Read the price on the demand curve: '+a+' − '+b+' × '+Qm+'.',{pre:'$'}),
   Q('Monopoly profit ($)',prof,'(P − MC) × Q'+(F?' − fixed cost':'')+' = ('+Pm+' − '+c+') × '+Qm+(F?' − '+F:'')+'.',{pre:'$',signed:true}),
   Q('Competitive output (P = MC)',Qc,a+' − '+b+'Q = '+c+' gives Q = '+Qc+'.'),
   Q('Consumer surplus under the monopoly ($)',cs,'½ × (choke price − P) × Q = ½ × ('+a+' − '+Pm+') × '+Qm+'.',{pre:'$'}),
   Q('Deadweight loss of the monopoly ($)',dwl,'½ × (P − MC) × (competitive Q − monopoly Q) = ½ × ('+Pm+' − '+c+') × ('+Qc+' − '+Qm+').',{pre:'$'}),
   O('Is the monopoly outcome efficient?','No: price is above marginal cost and output is below the competitive level',['No: price is above marginal cost and output is below the competitive level','Yes: MR = MC','Yes: it earns a profit'],'At '+Qm+' units, buyers value the last unit at '+Pm+' but it costs '+c+': trades worth making are not made.')
  ],'Steps: MR line (twice the slope), MR = MC for output, price from demand, profit, competitive output P = MC, deadweight loss triangle.',15)};
 for(let i=1;i<=4;i++)add('sd',genTax(i));
 for(let i=1;i<=2;i++)add('sd',genSub(i));
 for(let i=1;i<=3;i++)add('sd',genCtl(i));
 for(let i=1;i<=3;i++)add('sd',genEl(i));
 for(let i=1;i<=3;i++){const [a,b]=genPc(i);add('pc',a);add('pc',b)}
 for(let i=1;i<=4;i++)add('gt',genGt(i));
 for(let i=1;i<=3;i++)add('mo',genMo(i));
 BUILD['BUS2105:gv']=GV;window.MGIDS=IDS;
}
