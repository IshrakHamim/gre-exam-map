const QC_RULE="The four options never change: A is greater, B is greater, equal, or cannot be determined.";
const Q_FORMATS=B("q-formats","Question formats","Any maths topic can appear in any of these formats. Quantitative Comparison is the one you won't have met in other exams.",["The format changes how you answer, not which maths you need."],[
 B("q-qc","Quantitative Comparison","Two quantities, A and B. Which is greater? Roughly a third of Quant (estimate).",[QC_RULE,"Compare, don't calculate. You only need to know which is bigger.","If both quantities are plain numbers, “cannot be determined” is impossible."],[
  L("q-qc-plug","Testing numbers","When there are variables, try values and see whether the answer changes.",["Try 0, 1, –1, ½ and a large number","Two different results means D, and you can stop"],["Start with an easy value, then try to break the result with a strange one."],"Testing only 2 and 3.",[
   qc("x² = 9","x","2","D","x is 3 or –3. The first is greater than 2 and the second is less."),
   qc("x > 0","x²","x","D","x = 2 gives 4 against 2. x = ½ gives ¼ against ½."),
   qc("n is a negative integer","n³","n²","B","A negative cubed is negative and any square of it is positive.")],
   {real:[real("4.4","x > y. Compare |x + y| with |x – y|.","D","Nothing fixes the signs. Try 2 and 1, then 2 and –1."),real("5.2","x > 1. Compare x/(x + 1) with –x/(1 – x).","B","Rewrite the second as x/(x – 1). The smaller denominator gives the bigger value.")]}),
  L("q-qc-simp","Simplifying both sides","Treat the comparison like an inequality and cancel what the two sides share.",["You may add or subtract anything on both sides","You may multiply or divide by a positive number only"],["Cancel first, calculate last."],"Dividing both sides by a variable that might be negative or zero.",[
   qc("","37 × 49","38 × 48","B","37 × 49 = 37 × 48 + 37 and 38 × 48 = 37 × 48 + 48. Compare only 37 with 48."),
   qc("x > 0","3x + 7","3x + 5","A","Subtract 3x from both sides: 7 against 5."),
   qc("","1/3 + 1/4 + 1/5","1/4 + 1/5 + 1/6","A","Cancel the shared terms: 1/3 against 1/6.")],
   {links:[["Official examples with explanations","sample",16]]}),
  L("q-qc-fig","Figures that mislead","Geometric figures are not necessarily drawn to scale.",["You may trust: straight lines, order of points, which regions touch","You may not trust: lengths, angles, right angles that aren't marked"],["Redraw the figure in an extreme way that still obeys the facts given."],"Judging by eye.",[
   {...qc("Triangle ABC has AB = AC. The figure is not drawn to scale.","AB","BC","D","Equal sides AB and AC can be long and close together or nearly flat, so BC can be shorter or longer."),fig:svg(200,110,'<path class="ln" d="M100 12L40 92H160Z"/><text x="100" y="9">A</text><text x="30" y="98">B</text><text x="170" y="98">C</text>','Isosceles triangle ABC')},
   qc("A rectangle has perimeter 20.","The area of the rectangle","25","D","Sides 5 and 5 give exactly 25. Sides 1 and 9 give 9.")],
   {links:[["Official example with explanation","sample",14]]}),
  L("q-qc-hidden","Conditions that decide everything","A short condition such as “integer” or “positive” often settles the comparison.",["integer, positive, distinct, prime, consecutive"],["Read the condition twice and ask why it is there."],"Forgetting the condition once you start calculating.",[
   qc("n is an integer and 2 < n² < 10","n²","5","D","n² can be 4 or 9. (n = ±2 or ±3.)"),
   qc("p is a prime number greater than 2","The remainder when p is divided by 2","1","C","Every prime greater than 2 is odd."),
   qc("a and b are different positive integers with ab = 12","a + b","6","A","The pairs give 13, 8 or 7. All are above 6.")])]),
 B("q-mc","Choose one","Ordinary multiple choice with five options.",["The options are information. Read them before solving."],[
  L("q-mc-back","Working back from the options","Test the options in the question until one fits.",["Options are usually in order of size"],["Start with the middle value. It tells you which way to go next."],"Using this on a question that asks for an expression.",[
   q("Three times a number, decreased by 7, equals the number increased by 13. What is the number?","6|8|10|12|14","C","Test 10: 30 – 7 = 23 and 10 + 13 = 23."),
   q("A shirt costs $60 after a 25% discount. What was the original price?","$72|$75|$78|$80|$85","D","Test 80: 0.75 × 80 = 60. The trap is 75, which adds 25% to 60.")]),
  L("q-mc-plug","Putting in your own numbers","When the options contain variables, choose numbers, solve, then see which option gives your result.",["Avoid 0 and 1, and numbers already in the question","If two options match, try new numbers"],["Write your chosen numbers down so that you don't mix them up."],"Stopping when two options both match.",[
   q("If n pens cost d dollars, how many dollars do 12 pens cost at the same rate?","12d/n|12n/d|nd/12|d/(12n)|n/(12d)","A","Take n = 3 and d = 6: one pen costs 2, so 12 cost 24. Only 12d/n gives 24."),
   q("If x is an odd integer, which must be even?","x + 2|2x + 1|x² + 1|3x|x²","C","Take x = 3: only 9 + 1 = 10 is even.")],
   {real:[real("4.10","5 to the power 5x, times 25, equals 5ⁿ. Find n in terms of x.","B (5x + 2)","Write 25 as 5² and add the exponents."),real("5.11","A triangle has base b and height h with b = 2h. Give the area in terms of h.","C","½ × 2h × h = h².")]}),
  L("q-mc-est","Estimating","When options are far apart, a rough answer is enough.",["Round to friendly numbers","Round one factor up and the other down to stay close"],["Look at the gaps between options before calculating."],"Estimating when two options are close together.",[
   q("Approximately what is 19.8% of 5,034?","100|250|500|1,000|2,500","D","20% of 5,000 is 1,000."),
   q("A car travels 412 miles on 13.9 gallons. About how many miles per gallon is that?","20|25|30|35|40","C","420 ÷ 14 = 30.")],{links:[["Official example with explanation","sample",23]]})]),
 B("q-multi","Choose all that apply","Any number of the options may be right, unless the question says how many. There is no partial credit.",["Check every option, every time."],[
  L("q-mu-range","Range questions","Find the smallest and largest possible values. Everything allowed between them is correct.",["Watch for “strictly between” against “between, inclusive”"],["Find both ends first, then select."],"Finding one value that works and stopping.",[
   q("If 2 < x < 5 and y = 3x, which could be the value of y? Choose all that apply.","6|9|12|14|15","BCD","y is strictly between 6 and 15."),
   q("Two sides of a triangle are 5 and 8. Which could be the third side? Choose all that apply.","3|4|10|12|13","BCD","The third side is more than 3 and less than 13.")],
   {real:[real("4.14","A right triangle has one leg 4 and a hypotenuse between 4 and 8. Which could the other leg be?","A, B, C, D, E, F (all six)","The other leg is anything below √48, about 6.9. Only 26% dared to choose all six."),real("5.20","Six numbers in increasing order include a and 2a. Which could be the range?","C, D, E","The order limits a, which limits 2a, which limits the range.")]}),
  L("q-mu-test","Testing each statement","Several statements. Decide each one separately.",["“Must be true” means that no counterexample exists","“Could be true” means that one example is enough"],["Underline “must” or “could” first."],"Treating “could” as “must”.",[
   q("If a and b are both even integers, which must be even? Choose all that apply.","a + b|ab|a/b|a² + b","ABD","a/b can be 6/2 = 3, or not an integer at all."),
   q("If x < 0, which must be positive? Choose all that apply.","x²|–x|x³|x² – x","ABD","x³ is negative. x² – x is a positive plus a positive.")],
   {real:[real("4.9","Which of three inequalities have both a positive and a negative solution?","B (x³ < x)","½ works and so does –2. The other two fail for all positives, or for everything."),real("5.12","Someone multiplied by 2,073 instead of 2.073. Which single operations fix it?","A, D","Dividing by 1,000 and multiplying by 0.001 are the same thing.")]})]),
 B("q-ne","Numeric Entry","No options. You type a whole number, a decimal or a fraction.",["If no rounding is mentioned, enter the exact answer.","Equivalent forms such as 2.5 and 2.50, or 3/8 and 15/40, are all accepted."],[
  L("q-ne-num","Whole numbers and decimals","One box for one number.",["Units: dollars or cents, minutes or hours","Percent: if a % sign follows the box, type 25 and not 0.25"],["Reread the last line of the question before typing."],"Rounding halfway through. Round only at the end.",[
   q("A tank is 40% full. After 18 litres are added it is 70% full. How many litres does the tank hold?",null,"60","18 litres is 30% of the tank, and 18 ÷ 0.3 = 60."),
   q("Of the visitors to a museum, 30% are children and 20% of the children are under five. What percent of all visitors are children under five? ____ %",null,"6","0.3 × 0.2 = 0.06, so type 6.")],
   {real:[real("5.9","32% of people at a convention came from Asia and 45% of those are women. What percent of everyone is that?","14.4","0.32 × 0.45 = 0.144. The box is followed by %, so type 14.4.")]}),
  L("q-ne-frac","Fractions","Two boxes, one above the other.",["You don't have to reduce the fraction"],["Leave it unreduced if it fits. Reducing only adds risk."],"Typing the fraction upside down: part over whole.",[
   q("A bag has 4 red, 5 blue and 6 green marbles. What fraction of the marbles are not green?",null,"9/15 (or 3/5)","4 + 5 = 9 out of 15."),
   q("What is the average of 1/2 and 1/3?",null,"5/12","The sum is 5/6, and half of that is 5/12.")],
   {real:[real("4.8","List L is 2, x, y with average 10/3. What is the average of 1, 2, 3, x, y?","14/5","The first sum is 10, so x + y = 8. The second sum is 14.")]})]),
 B("q-di","Data Interpretation","One chart or table, sometimes two linked ones, with a few questions. If you did IELTS Task 1, you already know how to read these.",["Read titles, units and footnotes first.","Use only what the chart shows, not outside knowledge.","Percent and percentage points are different things."],[
  L("q-di-tab","Tables","Numbers in rows and columns.",["Percent change, ratio, average"],["Point at the row and the column before you calculate."],"Reading the neighbouring row.",[
   {...q("By what percent did sales at Store R increase from 2022 to 2023?","20%|25%|30%|50%|60%","B","The increase is 50, and 50 ÷ 200 = 25%."),fig:tbl(["Store","2022","2023"],[["P",320,400],["R",200,250],["S",480,350]])},
   {...q("In 2023, sales at Store P were what fraction of the total for the three stores?","1/4|1/3|2/5|1/2|3/5","C","400 ÷ (400 + 250 + 350) = 400 ÷ 1,000."),fig:tbl(["Store","2022","2023"],[["P",320,400],["R",200,250],["S",480,350]])}],
   {real:[real("5.13","A table shows how many states fall in each population band. Find Georgia's band from a ratio.","D","Turn the ratio 9 to 2 into millions, then find the band."),real("5.14","How much greater is one count than another, in percent?","A","Divide the difference by the smaller, original count. Only 36% got it."),real("5.15","Which band holds the median state?","C","With 50 states, count up to the 25th and 26th.")]}),
  L("q-di-bar","Bar and line graphs","Heights or points show values, often over time.",["Check whether the axis starts at zero","Steeper means faster change, not a larger value"],["Estimate values to the nearest gridline."],"Mixing up the largest increase with the largest percent increase.",[
   {...q("Which month had the greatest percent increase over the month before?","February|March|April|May|None","A","20 to 40 is 100%. 40 to 60 is 50%, 60 to 90 is 50% and 90 to 108 is 20%."),fig:bars("Visitors (thousands)",[["Jan",20],["Feb",40],["Mar",60],["Apr",90],["May",108]],108)},
   {...q("What was the average number of visitors a month, in thousands, over the five months?",null,"63.6","318 ÷ 5 = 63.6."),fig:bars("Visitors (thousands)",[["Jan",20],["Feb",40],["Mar",60],["Apr",90],["May",108]],108)}]),
  L("q-di-pie","Circle graphs","Slices show shares of one total.",["1% of a circle is 3.6°","Slice value = percent × total"],["Write the total beside each circle."],"Comparing slices of two circles that have different totals.",[
   {...q("The company spent $90,000 on rent. How much did it spend on salaries?","$120,000|$150,000|$180,000|$225,000|$450,000","D","20% is $90,000, so the total is $450,000, and half of it is $225,000."),fig:pie("Company spending",[["Salaries",50],["Rent",20],["Travel",18],["Other",12]])},
   {...q("How many degrees is the central angle of the “Travel” slice?",null,"64.8","18 × 3.6 = 64.8."),fig:pie("Company spending",[["Salaries",50],["Rent",20],["Travel",18],["Other",12]])}]),
  L("q-di-scat","Scatterplots and trends","Each point is one item measured in two ways.",["A line sloping up means the two rise together","The trend line gives a predicted value"],["Above the trend line means more than predicted."],"Saying that one thing causes the other. The graph shows only a link.",[
   {...q("How many of the plotted students scored higher than the trend line predicts?","1|2|3|4|5","C","Three points lie above the line."),fig:svg(240,160,'<path class="ax" d="M30 10V135H230"/><path class="ln" d="M40 125L220 25"/><circle cx="60" cy="95" r="4"/><circle cx="85" cy="118" r="4"/><circle cx="110" cy="66" r="4"/><circle cx="140" cy="92" r="4"/><circle cx="170" cy="32" r="4"/><circle cx="200" cy="55" r="4"/><text x="130" y="153">Hours of study</text><text x="52" y="9">Score</text>','Scatterplot of six students with a rising trend line')},
   q("A trend line for a set of cars is: price = 24,000 – 1,500 × age in years. What price does it predict for a 6-year-old car?","$9,000|$13,500|$15,000|$16,500|$18,000","C","24,000 – 9,000 = 15,000.")]),
  L("q-di-two","Two linked charts","One question needs a number from each chart.",["The first chart usually gives a total, the second a share"],["Write the chain first: total × share × share."],"Taking both numbers from one chart.",[
   {...q("How many of the college's science students are in their first year?","60|80|96|120|240","C","30% of 800 is 240 science students, and 40% of 240 is 96."),fig:bars("800 students, by faculty",[["Arts",45],["Science",30],["Law",25]],50,"%")+bars("Science students, by year",[["1st",40],["2nd",35],["3rd",25]],50,"%")},
   q("A city has 50,000 households. 60% own a car, and 15% of car-owning households own an electric one. How many households own an electric car?",null,"4500","50,000 × 0.6 × 0.15 = 4,500.")])])]);

const MR=(p)=>({links:[["This topic in the ETS Math Review","math",p+1]]});
const Q_ARITH=B("q-arith","Arithmetic","The base for everything else, and the source of many hard-looking questions. This is part 1 of the ETS Math Review.",["Know squares to 15, cubes to 5, powers of 2 to 2¹⁰ and the common fraction–percent pairs by heart."],[
 B("q-int","Integers","Whole numbers and how they divide.",["0 is an even integer and neither positive nor negative.","1 is not prime, and 2 is the only even prime."],[
  L("q-i-prime","Factors and primes","Breaking a number into primes answers most integer questions.",["Every integer above 1 has one prime factorisation","Number of factors: add 1 to each exponent and multiply. 12 = 2² × 3 has 3 × 2 = 6"],["Write the factorisation before anything else."],"Counting repeated primes when the question says “different” primes.",[
   q("How many positive factors does 72 have?","8|9|10|12|18","D","72 = 2³ × 3², so 4 × 3 = 12."),
   q("How many different prime factors does 360 have?","2|3|4|5|6","B","360 = 2³ × 3² × 5. The different primes are 2, 3 and 5."),
   qc("","The number of prime numbers between 20 and 30","2","C","Only 23 and 29.")],
   {real:[real("5.7","n is a positive integer. Compare the number of different prime factors of 9n and 8n.","D","It depends on whether n already contains 2 or 3. Only 24% got it.")]}),
  L("q-i-lcm","Common multiples and factors","Least common multiple and greatest common factor.",["LCM: take each prime at its highest power","GCF: take each shared prime at its lowest power","LCM × GCF = the product of the two numbers"],["“Meet again” or “both divide” means LCM. “Largest equal groups” means GCF."],"Multiplying the two numbers and calling it the LCM.",[
   q("Two lights flash every 12 and every 18 seconds. They flash together now. In how many seconds will they next flash together?","30|36|54|72|216","B","LCM of 2² × 3 and 2 × 3² is 2² × 3² = 36."),
   q("What is the greatest number of identical packs that can be made from 48 pens and 60 pencils, using all of them?",null,"12","GCF of 48 and 60.")],MR(4)),
  L("q-i-div","Divisibility","When one integer divides another exactly.",["By 3 or 9: the digit sum divides","By 4: the last two digits divide","By 6: passes both 2 and 3","If two numbers divide n, so does their LCM"],["Combine conditions with the LCM, not the product."],"Assuming that divisible by 4 and by 6 means divisible by 24. It only means 12.",[
   q("If n is divisible by both 6 and 4, n must be divisible by","8|10|12|18|24","C","LCM of 6 and 4 is 12. n = 12 shows that 24 is not required."),
   q("Which of these is divisible by 9?","2,134|4,518|5,216|7,103|8,240","B","4 + 5 + 1 + 8 = 18.")],
   {real:[real("4.12","An integer is divisible by 8 and by 15. What else must divide it?","B (24)","The LCM is 120. Of the options, only 24 divides 120.")]}),
  L("q-i-rem","Remainders","What is left after division.",["n = dq + r, with 0 ≤ r < d","Remainders can be added and multiplied, then divided again"],["Choose the smallest number that fits and use it. The remainder itself always fits."],"Dividing on the calculator and reading the decimal as the remainder.",[
   q("n leaves remainder 3 when divided by 7. What is the remainder when 2n is divided by 7?","1|3|5|6|7","D","Take n = 3: 2n = 6."),
   q("Today is Wednesday. What day will it be 100 days from now?","Monday|Tuesday|Thursday|Friday|Saturday","D","100 = 14 × 7 + 2, so two days after Wednesday.")],
   {real:[real("5.4","Compare the remainder when n is divided by 5 with the remainder when n + 10 is.","C","Adding a multiple of 5 changes nothing.")]}),
  L("q-i-odd","Odd and even","Rules for sums and products.",["odd + odd = even, odd + even = odd","A product is odd only if every factor is odd","even power keeps the parity of the base"],["Use 1 for odd and 2 for even, and test."],"Forgetting that 0 is even.",[
   q("If a is odd and b is even, which must be odd?","ab|a + b + 1|2a + b|a² + b|a(b + 2)","D","Take a = 1, b = 2: only 1 + 2 = 3 is odd."),
   qc("The product of three integers is odd.","The number of even integers among the three","0","C","One even factor would make the product even.")],
   {real:[real("5.18","f(x) is x – 1 for even x and x + 1 for odd x, and f(a) + f(b) = a + b. What must be true?","C (a + b is odd)","The –1 and +1 must cancel, so one is even and the other odd.")]}),
  L("q-i-cons","Consecutive integers","Integers in a row, or evenly spaced numbers.",["Average = median = (first + last) ÷ 2","Sum = average × count","Count from a to b, inclusive: b – a + 1"],["Write them around the middle: n – 1, n, n + 1."],"Forgetting the + 1 when counting.",[
   q("The sum of five consecutive integers is 85. What is the largest?","15|17|18|19|21","D","The middle is 85 ÷ 5 = 17, so the largest is 19."),
   q("How many integers are there from 14 to 63, inclusive?",null,"50","63 – 14 + 1.")])]),
 B("q-frac","Fractions and decimals","Working with parts.",["Keep fractions as fractions until the end. They cancel; decimals don't."],[
  L("q-fr-op","Operations","Adding, multiplying and dividing fractions.",["Add: common denominator","Divide: multiply by the reciprocal","1/(a + b) is not 1/a + 1/b"],["Cancel before multiplying."],"Taking a fraction of the original when the question means a fraction of what remains.",[
   q("Ana spends 1/3 of her money, then 1/4 of what is left. What fraction of the original remains?","5/12|1/2|7/12|2/3|3/4","B","2/3 is left, then 3/4 of that: 2/3 × 3/4 = 1/2."),
   q("What is (2/3) ÷ (4/9)?",null,"3/2 (or 1.5)","2/3 × 9/4 = 18/12.")],MR(7)),
  L("q-fr-cmp","Comparing sizes","Which fraction is bigger?",["Cross-multiply: a/b > c/d when ad > bc, for positives","Same numerator: the smaller denominator is bigger"],["Compare each fraction with ½ or 1 first."],"Comparing numerators only.",[
   qc("","5/8","7/11","B","5 × 11 = 55 and 7 × 8 = 56."),
   q("Which of the following is closest to 1/2?","4/9|5/9|6/13|7/15|11/23","E","The distances are 1/18, 1/18, 1/26, 1/30 and 1/46. 11/23 is nearest.")]),
  L("q-fr-dec","Decimals and place value","Digits, rounding, and decimals that stop or repeat.",["A reduced fraction terminates only if its denominator has no primes except 2 and 5","Tenths, hundredths, thousandths"],["Reduce the fraction before judging whether it terminates."],"Forgetting to reduce: 6/15 terminates because it is 2/5.",[
   q("Which fraction has a terminating decimal?","5/12|7/18|9/24|4/21|1/30","C","9/24 = 3/8, and 8 = 2³."),
   q("What is the 50th digit after the decimal point of 3/11 = 0.272727…?","0|2|3|5|7","E","Digits in even positions are 7.")],
   {real:[real("4.13","The only three outcomes of an experiment have probabilities p, p/2 and p/4. Find p.","D (4/7)","They add to 1, so 7p/4 = 1. A fraction equation in disguise. Only 34% got it.")]})]),
 B("q-exp","Exponents and roots","Powers and their inverse.",["Rewrite everything with the same base.","√16 is 4 only, but x² = 16 gives 4 and –4.","–3² = –9, while (–3)² = 9."],[
  L("q-e-rule","Exponent rules","Multiplying, dividing and raising powers.",["xᵃ · xᵇ = xᵃ⁺ᵇ","xᵃ ÷ xᵇ = xᵃ⁻ᵇ","(xᵃ)ᵇ = xᵃᵇ","x⁰ = 1 and x⁻ᵃ = 1/xᵃ"],["Turn 4, 8, 9, 25 and 27 into powers of 2, 3 and 5."],"Multiplying exponents when you should add.",[
   q("If 8ˣ = 2¹², what is x?","1.5|3|4|6|9","C","8 = 2³, so 3x = 12."),
   q("What is 3⁻² × 3⁵?","3|9|27|81|243","C","3³ = 27.")],
   {real:[real("4.10","5 to the power 5x, times 25, equals 5ⁿ. Find n in terms of x.","B (5x + 2)","25 is 5². Same base, so add the exponents."),real("5.6","½ to the power 1 – k is less than 1/8, and k is an integer. Compare k with –2.","B","1/8 is (½)³, and a smaller value needs a bigger exponent: 1 – k > 3, so k < –2.")]}),
  L("q-e-sum","Adding powers","There is no rule for adding powers, so factor.",["2¹⁰ + 2¹⁰ = 2 × 2¹⁰ = 2¹¹","Factor out the smallest power"],["Look for the common factor before calculating."],"Writing 2³ + 2⁴ as 2⁷.",[
   q("3⁸ + 3⁸ + 3⁸ =","3⁹|3¹¹|3²⁴|9⁸|9²⁴","A","3 × 3⁸."),
   q("What is (2²⁰ – 2¹⁹) ÷ 2¹⁸?","1|2|4|2¹⁹|½","B","2¹⁹(2 – 1) = 2¹⁹, and 2¹⁹ ÷ 2¹⁸ = 2.")]),
  L("q-e-root","Roots","Simplifying and comparing roots.",["√(ab) = √a × √b for a, b ≥ 0","√a + √b is not √(a + b)","√x = x^½"],["Pull out perfect squares: √72 = √36 × √2 = 6√2."],"Splitting a root over addition: √(9 + 16) is 5, not 7.",[
   q("√50 + √18 =","√68|8√2|2√17|15√2|34","B","5√2 + 3√2."),
   qc("","√17 + √10","√27","A","√17 > 4 and √10 > 3, so the sum is above 7. √27 is below 6.")],
   {real:[real("5.16","The cube root of x is 3, and x = √y. Find y.","729","Undo one root at a time: x = 27, and y = 27².")]})]),
 B("q-real","Number line and absolute value","Order, distance and sign.",["Mark 0 and 1 on the line and ask which side you are on."],[
  L("q-r-abs","Absolute value","Distance, which is never negative.",["|x – a| is the distance from x to a","|x| = 5 means x = 5 or x = –5"],["Turn it into words: “x is within 3 of 2”."],"Finding only one of the two solutions.",[
   q("How many integers satisfy |x – 2| < 3?","3|4|5|6|7","C","0, 1, 2, 3 and 4."),
   q("If |2x – 1| = 7, what is the sum of all values of x?","–3|0|1|4|8","C","2x – 1 = 7 gives 4, and 2x – 1 = –7 gives –3.")],
   {real:[real("4.4","x > y. Compare |x + y| with |x – y|.","D","It changes with the signs of x and y.")]}),
  L("q-r-small","Numbers between 0 and 1, and negatives","These behave the opposite way to ordinary numbers.",["For 0 < x < 1: x² < x < √x < 1/x","For negatives, the bigger-looking number is smaller"],["Test ½ and –½ whenever a variable is not restricted."],"Assuming that squaring makes a number bigger.",[
   q("If 0 < x < 1, which is greatest?","x|x²|√x|1/x|x³","D","Take x = ¼: the values are ¼, 1/16, ½, 4 and 1/64."),
   qc("–1 < a < 0","a³","a","A","Take a = –½: –1/8 is greater than –½.")],
   {real:[real("4.9","Is x³ < x true for some positive and some negative x?","B (yes)","It holds for ½ and for –2, but not for 2 or –½.")]})]),
 B("q-ratio","Ratio and proportion","Comparing amounts by division.",["Write a ratio 3 : 5 as 3k and 5k. Most ratio questions are finding k."],[
  L("q-ra-part","Part and whole","From a ratio to actual numbers.",["3 : 5 means 3/8 and 5/8 of the whole"],["Add the parts, find k, then answer."],"Reading 3 : 5 as three fifths of the whole.",[
   q("Boys and girls are in the ratio 3 : 5 and there are 40 students. How many girls are there?","15|16|20|24|25","E","8k = 40, so k = 5."),
   q("Cats and dogs in a shelter are in the ratio 4 : 7. There are 18 more dogs than cats. How many cats are there?","12|18|24|28|42","C","3k = 18, so k = 6 and there are 24 cats.")],
   {real:[real("5.13","Georgia's population is to West Virginia's as 9 to 2. West Virginia has 1.8 million. Find Georgia's.","D (8.1 million)","2k = 1.8, so k = 0.9.")]}),
  L("q-ra-comb","Combining ratios","Two ratios that share one item.",["Make the shared item equal in both"],["a : b = 2 : 3 and b : c = 4 : 5 becomes 8 : 12 : 15."],"Joining them without matching the shared item.",[
   q("a : b = 2 : 3 and b : c = 4 : 5. What is a : c?","2 : 5|8 : 15|3 : 5|8 : 12|1 : 2","B","b becomes 12 in both: a = 8 and c = 15."),
   q("If x/y = 3/4 and y/z = 2/9, what is x/z?","1/6|1/4|1/3|5/13|27/8","A","Multiply: 3/4 × 2/9 = 6/36.")]),
  L("q-ra-prop","Direct and inverse proportion","Two amounts that rise together, or trade off.",["Direct: y/x stays constant","Inverse: xy stays constant"],["Ask what happens to one when the other doubles."],"Using a direct proportion for workers and time.",[
   q("6 workers build a wall in 10 days. At the same rate, how many days would 15 workers take?","2.5|4|5|15|25","B","6 × 10 = 60 worker-days, and 60 ÷ 15 = 4."),
   q("On a map, 3 cm stands for 45 km. How many km does 8 cm stand for?",null,"120","15 km for each cm.")])]),
 B("q-pct","Percent","The most useful single skill in Quant, because charts use it too.",["Turn every change into a multiplier: up 20% is × 1.2 and down 20% is × 0.8.","No starting value given? Use 100."],[
  L("q-p-of","Percent of, and percent change","Finding a percent, or how much something changed.",["Change ÷ original × 100","“A is what percent of B” means A ÷ B"],["Circle the word after “of” or “than”. That is the base."],"Dividing by the new value instead of the old one.",[
   q("A price rises from $40 to $50. What is the percent increase?","10%|20%|25%|50%|80%","C","10 ÷ 40."),
   q("120 is what percent of 80?","66⅔%|75%|125%|140%|150%","E","120 ÷ 80 = 1.5.")],
   {real:[real("4.2","4 percent of s equals 3 percent of t, both positive. Compare s and t.","B","4s = 3t, so t is the larger."),real("5.14","One group of states is about what percent greater than another?","A","The base is the group after the word “than”.")]}),
  L("q-p-succ","Changes in a row","Two or more changes, one after the other.",["Multiply the multipliers, never add the percents"],["1.2 × 0.8 = 0.96, so up 20% then down 20% is down 4%."],"Adding the percents.",[
   q("A price rises by 20%, then falls by 20%. What is the overall change?","0%|down 2%|down 4%|up 4%|down 40%","C","1.2 × 0.8 = 0.96."),
   qc("A shirt costs $100.","Price after a 30% discount, then a further 20% off","$50","A","100 × 0.7 × 0.8 = $56. Adding to get 50% off is the trap.")]),
  L("q-p-rev","Finding the original","You know the value after a change and want the value before.",["Original = final ÷ multiplier"],["Write original × multiplier = final and solve."],"Applying the percent to the final value.",[
   q("After a 15% raise, Sam earns $46,000. What was Sam's salary before?","$39,100|$40,000|$40,500|$41,000|$42,500","B","46,000 ÷ 1.15."),
   q("A town lost 20% of its people and now has 9,600. How many did it have before?",null,"12000","9,600 ÷ 0.8.")]),
  L("q-p-profit","Profit, markup and discount","Percent in a shop.",["Profit = price – cost","Profit percent is taken on the cost unless stated otherwise"],["Set the cost to 100."],"Taking profit percent on the selling price.",[
   q("A shop buys a lamp for $80, marks it up by 50%, then sells it at 10% off. What is the profit?","$24|$28|$32|$36|$40","B","80 × 1.5 × 0.9 = 108, and 108 – 80 = 28."),
   q("An item sells for $69 at a 15% profit on cost. What was the cost?",null,"60","69 ÷ 1.15.")],{links:[["Official example with explanation","sample",30]]})])]);
