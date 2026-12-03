/* Review sheet data. FLASH['COURSE:n']={t,f:[formula,note],k:[[keyword,[points],toneIdx?]],ex}. A point "A => B" renders as a tag plus text. */
var FLASH=window.FLASH||{};
FLASH['BUS2105:4']={t:'Elasticity',f:['PED = %ΔQd ÷ %ΔP','Midpoint method: %Δ = change ÷ average. Absolute value. Same result up or down.'],k:[
['PED scale',['0 => perfectly inelastic','below 1 => inelastic','1 => unit elastic','above 1 => elastic','∞ => perfectly elastic'],0],
['Demand is more elastic when',['Close substitutes','Big share of income','More time to adjust','Necessity = inelastic, luxury = elastic'],1],
['Along a straight demand line',['High price => elastic','Midpoint => PED = 1','Low price => inelastic'],2],
['Total revenue test (TR = P × Q)',['P down, TR up => elastic','P down, TR down => inelastic','TR unchanged => unit elastic','TR is maximal where PED = 1'],3],
['Income elasticity',['Above 1 => normal, elastic','0 to 1 => normal, inelastic','Below 0 => inferior good'],0],
['Cross elasticity',['Positive => substitutes (burger, pizza)','Negative => complements'],4],
['Elasticity of supply',['Easy resource substitution => more elastic','More time => more elastic','Momentary supply is perfectly inelastic'],1]
],ex:'Pizza: $20.50 to $19.50, quantity 9 to 11. %ΔQ = 20%, %ΔP = 5%, so PED = 4, elastic.'};
