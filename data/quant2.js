const Q_ALG=B("q-alg","Algebra","Turning words into equations, and solving them. This is part 2 of the ETS Math Review.",["Check whether the question wants x or a combination such as x + y. The combination can be quicker.","Plugging in numbers is a legitimate method whenever the algebra gets long."],[
 B("q-expr","Expressions","Rewriting without changing the value.",["When you see squares, look for one of the three identities first."],[
  L("q-x-id","The three identities","Patterns that turn long algebra into one step.",["(a + b)² = a² + 2ab + b²","(a – b)² = a² – 2ab + b²","a² – b² = (a + b)(a – b)"],["Learn to spot them in both directions."],"Writing (a + b)² as a² + b².",[
   q("If x + y = 10 and x – y = 4, what is x² – y²?","14|21|36|40|100","D","(x + y)(x – y) = 40. There is no need to find x and y."),
   q("If a + b = 7 and ab = 10, what is a² + b²?","17|29|39|49|69","B","49 – 2 × 10 = 29."),
   q("What is 101² – 99²?",null,"400","(101 + 99)(101 – 99) = 200 × 2.")],
   MR(36)),
  L("q-x-fac","Simplifying and factoring","Taking out common factors and cancelling.",["Cancel factors, never terms","x² + bx + c: two numbers that multiply to c and add to b"],["Factor top and bottom fully before cancelling."],"Cancelling the x in (x + 3)/x.",[
   q("For x ≠ 3, (x² – 9)/(x – 3) =","x – 3|x + 3|x² – 3|x – 9|3","B","(x + 3)(x – 3)/(x – 3)."),
   q("If 3x + 6y = 24, what is x + 2y?","4|6|8|12|18","C","Divide everything by 3. You can't find x and y, and you don't need to.")])]),
 B("q-lin","Linear equations","Equations with no powers.",["Whatever you do to one side, do to the other."],[
  L("q-l-one","One unknown","Clear brackets and fractions, then collect terms.",["Multiply through by the common denominator"],["Substitute your answer back in. It takes five seconds."],"Forgetting to multiply every term.",[
   q("If (x + 4)/3 = (2x – 1)/5, what is x?","17|19|21|23|25","D","5x + 20 = 6x – 3."),
   q("If 0.3x + 1.2 = 3, what is x?",null,"6","0.3x = 1.8.")],
   {real:[real("4.6","(a – b)/(a + b) = 2 and b = 1. Find a.","E (–3)","Substitute b first: a – 1 = 2a + 2. 87% got it.")]}),
  L("q-l-two","Two unknowns","Two equations solved together.",["Elimination: add or subtract the equations","Substitution: put one into the other"],["Try adding or subtracting the equations before anything else. It may give the answer directly."],"Solving for x when the question asks for y.",[
   q("3x + 2y = 16 and x + 2y = 8. What is x?","2|3|4|5|8","C","Subtract: 2x = 8."),
   q("5x + 3y = 19 and 3x + 5y = 21. What is x + y?","4|5|6|8|10","B","Add: 8x + 8y = 40."),
   q("2 pens and 3 books cost $19. 4 pens and 1 book cost $13. How many dollars does a book cost?",null,"5","Double the first: 4p + 6b = 38. Subtract the second: 5b = 25.")],
   {real:[real("4.15","A company's total cost is fixed plus so much per unit. From two months' figures, find the fixed cost.","B ($30,000)","Subtract the months to get the cost per unit: 135,000 ÷ 5,000 = 27.")]})]),
 B("q-quad","Quadratic equations","Equations with x².",["Move everything to one side so that it equals zero.","Expect two solutions."],[
  L("q-q-solve","Solving","Factoring, or the formula.",["If (x – a)(x – b) = 0, x = a or x = b","x = (–b ± √(b² – 4ac)) ÷ 2a"],["Factor first. Use the formula only when factoring fails."],"Dividing both sides by x and losing the solution x = 0.",[
   q("What are all the solutions of x² = 5x?","0 only|5 only|0 and 5|–5 and 0|–5 and 5","C","x(x – 5) = 0."),
   q("If x² – 5x + 6 = 0, which could be the value of x + 1? Choose all that apply.","2|3|4|6","BC","x is 2 or 3.")],
   {real:[real("5.19","y⁻² + 2y⁻¹ – 15 = 0. Which could be y?","C (–1/5)","Let z = 1/y: z² + 2z – 15 = 0, so z is 3 or –5. Then turn z back into y. Forgetting that step is the trap.")]}),
  L("q-q-num","Sum, product and number of solutions","Facts you can read without solving.",["For x² + bx + c = 0: the sum is –b and the product is c","b² – 4ac > 0: two real solutions, = 0: one, < 0: none"],["Use these when the question asks about the solutions but not for them."],"Getting the sign of the sum wrong.",[
   q("What is the sum of the solutions of x² – 7x + 3 = 0?","–7|–3|3|7|10","D","–b = 7."),
   q("For which value of k does x² + 6x + k = 0 have exactly one solution?","3|6|9|12|36","C","36 – 4k = 0.")])]),
 B("q-ineq","Inequalities","Ranges of values.",["Flip the sign when you multiply or divide by a negative.","Never multiply by a variable whose sign you don't know."],[
  L("q-n-lin","Solving inequalities","The same as equations, with one extra rule.",["Do the same thing to all three parts of a < x < b"],["Test one number from your answer in the original."],"Forgetting to flip the sign.",[
   q("If –2x + 5 < 11, then","x < –3|x > –3|x < 3|x > 3|x < –8","B","–2x < 6, and dividing by –2 flips the sign."),
   q("If –3 ≤ 2x + 1 ≤ 9, how many integer values can x take?",null,"7","–2 ≤ x ≤ 4.")]),
  L("q-n-range","Combining ranges","The largest or smallest value of a sum, difference or product.",["For products, test all four combinations of the ends","The maximum of x – y uses the minimum of y"],["List the end values and calculate each combination."],"Assuming the largest product comes from the two largest numbers. Two negatives may beat it.",[
   q("If –4 ≤ x ≤ 3 and –5 ≤ y ≤ 2, what is the greatest possible value of xy?","6|8|15|20|25","D","(–4)(–5) = 20."),
   q("If 1 ≤ a ≤ 6 and 2 ≤ b ≤ 10, what is the greatest possible value of a – b?","–4|4|5|8|16","B","6 – 2.")])]),
 B("q-func","Functions and sequences","Rules that turn one number into another.",["Follow the rule exactly as written. It is a recipe, not a trick."],[
  L("q-f-fx","f(x) notation","Putting values into a rule.",["f(3) means put 3 wherever x appears","Domain: no zero denominators, no square roots of negatives"],["Put brackets round whatever you substitute."],"Treating f(x + 2) as f(x) + 2.",[
   q("If f(x) = x² – 3x, what is f(–2)?","–10|–2|2|10|12","D","4 + 6."),
   q("If f(x) = 2x + 1 and f(f(a)) = 15, what is a?","2|3|4|5|7","B","f(a) must be 7, so a = 3.")],
   {real:[real("5.18","A rule subtracts 1 from even numbers and adds 1 to odd ones. f(a) + f(b) = a + b. What must be true?","C","One must be even and the other odd, so the changes cancel.")]}),
  L("q-f-sym","Invented symbols","A made-up operation, defined in the question.",["Example: a ◆ b = a² – b"],["Copy the definition and replace the letters one at a time.","Work brackets from the inside out."],"Assuming a ◆ b equals b ◆ a.",[
   q("If a ◆ b = a² – 2b, what is 3 ◆ (2 ◆ 1)?","1|3|5|7|9","C","2 ◆ 1 = 2, and 3 ◆ 2 = 9 – 4 = 5."),
   q("If x★ = x/(x – 1) for x ≠ 1, what is (3★)★?",null,"3","3★ = 3/2, and (3/2) ÷ (1/2) = 3.")]),
  L("q-f-seq","Sequences","Lists of numbers that follow a rule.",["Arithmetic: aₙ = a₁ + (n – 1)d","Geometric: aₙ = a₁ × rⁿ⁻¹","Some define each term from the previous one"],["Write out the first four terms."],"Using n instead of n – 1.",[
   q("The first term is 5 and each later term is 4 more than the one before. What is the 20th term?","76|79|81|84|85","C","5 + 19 × 4."),
   q("a₁ = 3 and aₙ = 2aₙ₋₁ – 1. What is a₄?","9|15|17|23|33","C","3, 5, 9, 17.")]),
  L("q-f-pat","Repeating patterns","Units digits and cycles.",["Units digits of powers repeat every 1, 2 or 4 steps","2: 2, 4, 8, 6. 3: 3, 9, 7, 1. 7: 7, 9, 3, 1"],["Find the cycle length, then use the remainder."],"When the remainder is 0, the answer is the last item in the cycle and not the first.",[
   q("What is the units digit of 3¹⁰²?","1|3|7|9|0","D","102 leaves remainder 2 when divided by 4, so take the 2nd in 3, 9, 7, 1."),
   q("What is the units digit of 7⁴⁰?",null,"1","40 is a multiple of 4, so take the last in 7, 9, 3, 1.")],
   {links:[["Official example with explanation","sample",27]]})]),
 B("q-word","Word problems","Stories that hide a simple equation.",["Name the unknown, translate phrase by phrase, and check units.","“Is” means equals, “of” means times, “per” means divided by."],[
  L("q-w-speed","Speed, distance, time","Moving objects.",["Distance = speed × time","Average speed = total distance ÷ total time","Towards each other: add the speeds. Chasing: subtract"],["Draw a small table: speed, time, distance."],"Averaging two speeds.",[
   q("You drive 60 km at 30 km/h and return at 60 km/h. What is your average speed, in km/h?","40|42|45|48|50","A","120 km in 3 hours."),
   q("Two trains 300 km apart travel towards each other at 70 and 80 km/h. After how many hours do they meet?","1.5|2|2.5|3|4","B","300 ÷ 150.")]),
  L("q-w-work","Work rates","People or machines doing a job.",["Rate = 1 ÷ time for the whole job","Together: add the rates"],["Choose a job size that divides easily, such as 60 parts."],"Adding or averaging the times.",[
   q("Ana paints a room in 6 hours and Ben in 3. How long do they take together, in hours?","1.5|2|3|4.5|9","B","1/6 + 1/3 = 1/2 of the room each hour."),
   q("A pipe fills a tank in 4 hours and a drain empties it in 6. With both open, how many hours does it take to fill the empty tank?",null,"12","1/4 – 1/6 = 1/12.")],
   {real:[real("5.8","Two machines copy at different rates. How many more copies does one make in 4 minutes than the other in 6?","B (12)","Find each per-minute rate: 30 and 48.")]}),
  L("q-w-mix","Mixtures","Combining things of different strength or price.",["Track the amount of the pure thing, not the percent","Amount = percent × volume"],["Write: pure in the first + pure in the second = pure in the total."],"Averaging the percents when the amounts are different.",[
   q("How many litres of pure water must be added to 20 litres of a 30% salt solution to make it 20%?","5|8|10|12|15","C","6 litres of salt is 20% of 30, so add 10."),
   q("6 kg of nuts at $10 a kg are mixed with 4 kg at $15 a kg. What is the price per kg of the mix, in dollars?",null,"12","120 ÷ 10.")]),
  L("q-w-int","Interest and growth","Money or populations that grow.",["Simple: P(1 + rt/100)","Compound: P(1 + r/100)ᵗ","Doubling every k years: P × 2^(t/k)"],["For two or three years, multiply step by step."],"Using simple interest when the question says compounded.",[
   q("$2,000 is invested at 10% a year, compounded annually. What is it worth after 2 years?","$2,200|$2,400|$2,420|$2,440|$2,662","C","2,000 × 1.1 × 1.1."),
   q("A colony doubles every 3 hours. It has 500 cells now. How many will it have in 12 hours?","2,000|4,000|6,000|8,000|16,000","D","Four doublings: 500 × 16.")],
   {real:[real("4.7","A $6,000 loan at simple interest is repaid with $6,840 after a year. Find the rate.","D (14%)","840 ÷ 6,000.")]}),
  L("q-w-age","Ages, coins and costs","Two unknowns described in words.",["“In 5 years” adds 5 to everyone","“3 more than twice x” is 2x + 3"],["Translate one sentence into one equation."],"Writing “5 less than x” as 5 – x.",[
   q("Maria is three times as old as Leo. In 10 years she will be twice as old as he is. How old is Leo now?","5|8|10|15|20","C","3L + 10 = 2(L + 10)."),
   q("A box has 20 coins, all 5-cent or 10-cent, worth $1.45 in total. How many are 10-cent coins?",null,"9","If all were 5-cent the box would hold $1.00. The extra 45 cents is nine 5-cent upgrades.")])]),
 B("q-coord","Coordinate geometry","Algebra drawn on a plane. These graphs are to scale.",["Sketch it. A rough picture often answers the question."],[
  L("q-c-line","Lines and slope","Slope, intercepts and equations.",["Slope = change in y ÷ change in x","y = mx + b, where b is the y-intercept","Parallel: equal slopes. Perpendicular: slopes multiply to –1"],["Put the equation into y = mx + b first."],"Mixing up the x-intercept (y = 0) and y-intercept (x = 0).",[
   q("What is the slope of a line perpendicular to y = 2x + 5?","–2|–½|½|2|5","B","2 × –½ = –1."),
   q("What is the x-intercept of 3x – 4y = 12?","–4|–3|3|4|12","D","Set y = 0: 3x = 12.")],
   {real:[real("5.3","Lines j and k pass through (1, 2) and (2, 1), both with positive slope. Compare the slopes.","D","One point doesn't fix a line. Each could be steep or shallow. The word “positive” is all you know.")]}),
  L("q-c-dist","Distance and midpoint","Between two points.",["Distance is Pythagoras: √(Δx² + Δy²)","Midpoint is the average of the x's and the average of the y's"],["Draw the right triangle and look for 3-4-5."],"Subtracting to find the midpoint. You add and halve.",[
   q("What is the distance between (–1, 2) and (5, 10)?","8|9|10|12|14","C","6 and 8 give 10."),
   q("M(3, –1) is the midpoint of AB, and A is (–2, 4). What is B?","(8, –6)|(½, 1½)|(5, –5)|(1, 3)|(8, 6)","A","From A to M is +5 and –5. Do it again.")],
   {real:[real("5.10","Find the midpoint of (–2, 1) and (4, –7).","C (1, –3)","Average each coordinate.")]}),
  L("q-c-para","Parabolas, circles and shifts","Graphs of functions.",["y = a(x – h)² + k has its turning point at (h, k)","Circle: (x – a)² + (y – b)² = r²","f(x) + 2 moves up 2; f(x – 2) moves right 2"],["Find where the graph crosses the axes and where it turns."],"Thinking that f(x – 2) moves left.",[
   q("What is the lowest point of the graph of y = (x – 3)² + 4?","(–3, 4)|(3, 4)|(3, –4)|(4, 3)|(0, 13)","B","The square is smallest, 0, at x = 3."),
   q("The graph of y = f(x) passes through (1, 5). Which point must be on y = f(x – 2)?","(–1, 5)|(1, 3)|(1, 7)|(3, 5)|(3, 7)","D","It moves right by 2.")],
   {links:[["Official example with explanation","sample",22]]})])]);

const Q_GEO=B("q-geo","Geometry","A small, fixed set of facts about shapes. Proofs are never asked. This is part 3 of the ETS Math Review.",["ETS gives you no formula sheet.","Redraw the figure and write in everything you know. Don't trust how it looks.","Stuck? Draw a line that makes a right triangle."],[
 B("q-lines","Lines and angles","How angles relate.",["A straight line is 180° and a full turn is 360°."],[
  L("q-g-par","Parallel lines","A line crossing two parallel lines makes only two sizes of angle.",["All the small angles are equal, and so are all the big ones","Small + big = 180°"],["Mark every equal angle before calculating."],"Assuming that lines are parallel because they look it.",[
   {...q("Lines k and m are parallel. What is x?","40|70|110|130|140","E","The 40° angle and x are a small and a big one, so they add to 180°."),fig:svg(220,120,'<path class="ln" d="M20 35H200M20 90H200M60 115L165 8"/><text x="205" y="38">k</text><text x="205" y="93">m</text><text x="158" y="29">40°</text><text x="72" y="83">x°</text>','Two parallel lines crossed by a third line')},
   q("Two angles form a straight line, and one is four times the other. How many degrees is the smaller?",null,"36","5a = 180.")],
   {real:[real("4.1","Line k is parallel to m. Compare two sums of marked angles.","C","Each pair is one small and one big angle, so both sums are 180°.")]}),
  L("q-g-poly","Polygon angles","Shapes with any number of sides.",["Interior angles add to (n – 2) × 180°","Exterior angles always add to 360°"],["For a regular shape, 360 ÷ exterior angle = number of sides."],"Using n × 180.",[
   q("What is each interior angle of a regular hexagon?","60°|108°|120°|135°|144°","C","4 × 180 ÷ 6."),
   q("Each interior angle of a regular polygon is 150°. How many sides has it?","8|10|12|15|18","C","The exterior angle is 30°, and 360 ÷ 30 = 12.")])]),
 B("q-tri","Triangles","The biggest geometry topic. Most other shapes are solved by cutting them into triangles.",["Look for a hidden right triangle first."],[
  L("q-t-ang","Angles and side lengths","What makes a triangle possible.",["Angles add to 180°","An exterior angle equals the two far interior angles added","The longest side faces the largest angle","Each side is less than the sum and more than the difference of the other two"],["Equal sides mean equal angles, and the reverse."],"Accepting sides such as 3, 4 and 7. That is a flat line.",[
   q("Two sides of an isosceles triangle are 4 and 9. What is its perimeter?","13|17|22|26|It cannot be determined","C","4, 4, 9 is impossible because 4 + 4 < 9. So 9 + 9 + 4."),
   q("The angles of a triangle are in the ratio 2 : 3 : 4. How many degrees is the largest?",null,"80","9k = 180, so k = 20.")],
   {real:[real("5.1","Compare the ratio of two sides within equilateral triangle T with the same ratio within X.","C","All sides of an equilateral triangle are equal, so both ratios are 1. The size fact is a distraction.")]}),
  L("q-t-pyth","Pythagoras","Right triangles.",["a² + b² = c², with c opposite the right angle","Learn 3-4-5, 5-12-13, 8-15-17 and their multiples"],["Check for a known triple before squaring."],"Using it on a triangle that isn't right-angled.",[
   q("A 13-metre ladder leans on a wall with its foot 5 metres away. How many metres up does it reach?","8|10|11|12|14","D","5-12-13."),
   q("What is the diagonal of a rectangle 9 by 12?",null,"15","3 times 3-4-5.")],
   {real:[real("4.14","One leg is 4 and the hypotenuse is between 4 and 8. Which values can the other leg take?","All six (1 to 6)","x² + 16 must be between 16 and 64.")]}),
  L("q-t-spec","Special right triangles","Two shapes whose sides you can write at once.",["45-45-90: 1 : 1 : √2","30-60-90: 1 : √3 : 2, with 1 opposite 30°","Half a square, and half an equilateral triangle"],["Seeing √2 or √3 in the options is a hint."],"Putting √3 opposite the 30° angle.",[
   q("What is the area of an equilateral triangle with side 4?","4|4√2|4√3|8|8√3","C","The height is 2√3, and ½ × 4 × 2√3."),
   q("A square has a diagonal of 10. What is its side?","5|5√2|5√3|10√2|20","B","10 ÷ √2.")]),
  L("q-t-area","Area","Half of base times height.",["Any side can be the base. The height must be at 90° to it","Same base and same height means the same area"],["If the height is outside the triangle, extend the base."],"Using a slanted side as the height.",[
   q("A right triangle has legs 6 and 8. What is the height drawn to its longest side?","4|4.8|5|6|7","B","The area is 24 and the longest side is 10, so 24 = ½ × 10 × h."),
   qc("Triangle PQR has PQ = 6 and QR = 8.","The area of triangle PQR","24","D","24 is the largest it can be, when the angle is 90°. It can be equal or less.")],
   {real:[real("5.11","A triangle's base is twice its height h. Give the area.","C (h²)","½ × 2h × h.")]}),
  L("q-t-sim","Similar triangles","Same shape, different size.",["Two equal angles are enough","Sides scale by k, areas by k²"],["Match the sides that face equal angles."],"Scaling the area by k instead of k².",[
   q("A 2-metre pole casts a 3-metre shadow. A tree casts an 18-metre shadow at the same time. How tall is the tree, in metres?","9|12|15|17|27","B","18 ÷ 3 = 6 times bigger."),
   q("Two similar triangles have sides in the ratio 2 : 3. The smaller has area 20. What is the area of the larger?","30|40|45|60|90","C","20 × 9/4.")])]),
 B("q-quadl","Quadrilaterals","Four-sided shapes.",["The angles always add to 360°."],[
  L("q-4-rect","Squares and rectangles","Area, perimeter and diagonals.",["For a fixed perimeter, the square has the largest area","Diagonal of a square = side × √2"],["Write area and perimeter as two equations."],"Thinking that equal perimeters mean equal areas.",[
   q("A rectangle has perimeter 28 and area 48. What is its longer side?","6|7|8|12|16","C","Sides that add to 14 and multiply to 48: 6 and 8."),
   q("Each side of a square is increased by 10%. By what percent does its area increase?",null,"21","1.1² = 1.21.")],{links:[["Official example with explanation","sample",29]]}),
  L("q-4-par","Parallelograms and trapezoids","Slanted shapes.",["Parallelogram: base × height","Trapezoid: ½ × (sum of the parallel sides) × height","Parallelogram: opposite angles equal, neighbours add to 180°"],["Drop a perpendicular to find the height."],"Multiplying the two sides of a parallelogram.",[
   q("A trapezoid has parallel sides 7 and 11 and height 6. What is its area?","42|48|54|66|108","C","½ × 18 × 6."),
   q("A parallelogram has sides 10 and 6 and one angle of 30°. The side of length 10 is the base. What is its area?","18|30|30√3|48|60","B","The height is 6 × ½ = 3.")])]),
 B("q-circ","Circles","Everything follows from the radius.",["Find the radius first."],[
  L("q-o-area","Area and circumference","The two basic formulas.",["Area = πr²","Circumference = 2πr = πd","Radius × k: circumference × k, area × k²"],["Leave π in the answer unless told otherwise."],"Using the diameter as the radius.",[
   q("A circle has circumference 10π. What is its area?","5π|10π|20π|25π|100π","D","r = 5."),
   q("The radius of a circle is doubled. Its area becomes how many times as large?",null,"4","2².")],
   {real:[real("4.3","Three circles sit on one line, two small ones inside the large. Compare the large circumference with the two small ones added.","C","The two small diameters add up to the large one, and circumference is π × diameter.")]}),
  L("q-o-arc","Arcs and sectors","A slice of a circle.",["Arc ÷ circumference = sector ÷ area = angle ÷ 360"],["Find the fraction of the circle first."],"Giving the arc length when asked for the sector's perimeter, which includes two radii.",[
   q("A sector has a 60° angle in a circle of radius 6. What is its area?","π|2π|6π|12π|36π","C","1/6 of 36π."),
   q("An arc of length 4π is part of a circle of radius 12. What is its central angle, in degrees?",null,"60","4π ÷ 24π = 1/6.")]),
  L("q-o-ins","Circles with other shapes","Shapes inside or around circles.",["An angle on the circle that stands on a diameter is 90°","A central angle is twice the angle on the circle","A tangent meets the radius at 90°","Square inside a circle: its diagonal is the diameter"],["Draw the radius to every point that matters."],"Confusing a square inside a circle (diagonal = diameter) with one outside it (side = diameter).",[
   q("A square is inscribed in a circle of radius 5. What is the area of the square?","25|50|50√2|75|100","B","The diagonal is 10, and 10² ÷ 2 = 50."),
   {...q("AB is a diameter of the circle, AC = 6 and BC = 8. What is the radius?","4|5|6|7|10","B","The angle at C is 90°, so AB = 10."),fig:svg(180,140,'<circle class="ln" cx="90" cy="75" r="55"/><path class="ln" d="M35 75H145L74.6 22.2Z"/><text x="24" y="79">A</text><text x="156" y="79">B</text><text x="68" y="15">C</text>','Triangle ABC inside a circle with AB as diameter')}])]),
 B("q-3d","3-D figures","Boxes and cylinders.",["Scale the sides by k and the surface scales by k², the volume by k³."],[
  L("q-3-box","Boxes and cubes","Rectangular solids.",["Volume = lwh","Surface = 2(lw + lh + wh)","Longest diagonal = √(l² + w² + h²)"],["Unfold it in your head to find the surface."],"Thinking that doubling every side doubles the volume.",[
   q("A cube has surface area 54. What is its volume?","9|18|27|36|81","C","Each face is 9, so the side is 3."),
   q("How many 2-cm cubes fit in a box 6 cm by 8 cm by 10 cm?",null,"60","3 × 4 × 5.")]),
  L("q-3-cyl","Cylinders","A circle with height.",["Volume = πr²h","Surface = 2πr² + 2πrh. The side unrolls into a rectangle"],["Compare cylinders with ratios, not full calculations."],"Treating radius and height as equally important. The radius is squared.",[
   q("Cylinder A has twice the radius and half the height of cylinder B. The volume of A is how many times the volume of B?","½|1|2|4|8","C","2² × ½."),
   q("A cylinder has radius 3 and height 5. What is its volume?","15π|30π|45π|48π|75π","C","π × 9 × 5.")],
   {real:[real("5.5","A cylinder of radius 2 has volume 15. Compare its height with 2.","B","The height is 15/4π, a little over 1.")]})])]);

const Q_DATA=B("q-data","Data analysis","Statistics, counting and probability. Usually the least familiar part of the maths. This is part 4 of the ETS Math Review.",["Formal inference (hypothesis tests and so on) is not tested.","Understanding beats formulas here."],[
 B("q-stats","Averages and spread","Describing a list of numbers.",["Put the list in order before finding a median, quartile or range."],[
  L("q-s-mean","Mean and weighted mean","The balance point of a list.",["Sum = mean × count","Weighted mean lies nearer the larger group"],["Turn every mean question into a sum question."],"Averaging two averages when the groups differ in size.",[
   q("The average of 5 numbers is 12. One is removed and the average becomes 10. What was removed?","2|10|12|18|20","E","60 – 40."),
   q("20 students average 70 and 30 students average 80. What is the average for all 50?","74|75|76|77|78","C","(1,400 + 2,400) ÷ 50.")],
   {real:[real("4.8","Lists 2, x, y and 1, 2, 3, x, y share two unknowns. From one average, find the other.","14/5","You need x + y, not x and y.")]}),
  L("q-s-med","Median, mode and range","The middle, the commonest and the spread.",["Even count: the median is the average of the middle two","Range = largest – smallest"],["Ask whether an extreme value would change it. The median barely moves; the mean and range do."],"Finding the median of an unordered list.",[
   q("What is the median of 9, 2, 7, 4, 12, 7?","4|5.5|6.5|7|8","D","In order: 2, 4, 7, 7, 9, 12."),
   qc("Five different positive integers have median 10.","The mean of the five integers","10","D","1, 2, 10, 11, 12 has a mean below 10. 8, 9, 10, 50, 60 is above.")],
   {real:[real("5.15","Which population band contains the median of 50 states?","C","Count to the 25th and 26th values."),real("5.20","Six ordered numbers include a and 2a. What could the range be?","C, D, E","a is between 4.1 and 8.5, and 2a is above 9.2. So 2a lies between 9.2 and 17.")]}),
  L("q-s-sd","Standard deviation","How far values typically sit from the mean.",["More spread out means larger","Adding a constant changes nothing","Multiplying by k multiplies it by |k|","All values equal means 0"],["Compare how spread out the lists look. You will rarely calculate it."],"Thinking that larger numbers have a larger standard deviation.",[
   q("Which list has the greatest standard deviation?","5, 5, 5, 5|98, 99, 100, 101|1, 2, 3, 4|0, 10, 20, 30|50, 51, 50, 51","D","Its values are farthest from their mean."),
   qc("List X is 3, 8, 11. List Y is 103, 108, 111.","Standard deviation of X","Standard deviation of Y","C","Y is X with 100 added to each value.")],
   {real:[real("4.5","Two bar charts of data in multiples of 10. Compare the standard deviations.","B","Look at which chart has more of its values far from the centre. Only 27% got it.")]}),
  L("q-s-quar","Quartiles, percentiles and boxplots","Dividing ordered data into parts.",["Q1, Q2 (the median) and Q3 cut the data into four equal groups","Interquartile range = Q3 – Q1, the middle half","Boxplot: box from Q1 to Q3, a line at the median, whiskers to the ends"],["Each of the four parts of a boxplot holds about 25% of the data, however wide it is."],"Thinking that a longer part of the box holds more data.",[
   {...q("What is the interquartile range of the data shown?","10|15|25|30|45","C","45 – 20."),fig:svg(240,80,'<path class="ax" d="M20 62H220"/><path class="ln" d="M40 30H80M180 30H220M40 22V38M220 22V38M80 16H180V44H80ZM120 16V44"/><text x="40" y="76">10</text><text x="80" y="76">20</text><text x="120" y="76">30</text><text x="180" y="76">45</text><text x="220" y="76">55</text>','Boxplot with minimum 10, first quartile 20, median 30, third quartile 45, maximum 55')},
   q("In a group of 400 test takers, a score at the 80th percentile is higher than about how many of the scores?",null,"320","80% of 400.")])]),
 B("q-sets","Sets and Venn diagrams","Overlapping groups.",["Watch the words: “play tennis” includes those who also play something else. “Only tennis” does not."],[
  L("q-v-two","Two groups","The overlap is counted twice, so take it out once.",["Total = A + B – both + neither"],["A 2 × 2 table works for almost every question."],"Forgetting the people in neither group.",[
   q("Of 50 people, 30 like tea, 25 like coffee and 10 like both. How many like neither?","0|5|10|15|20","B","50 – (30 + 25 – 10)."),
   q("In a class, 60% study French, 45% study German and every student studies at least one of them. What percent study both?",null,"5","105 – 100.")],
   {real:[real("4.11","Of 180 judges, 30% are women, 25% are from minority groups and 1/9 of the women are both. How many are neither?","C (87)","54 + 45 – 6 = 93, and 180 – 93.")]}),
  L("q-v-three","Three groups","Three circles that overlap.",["Total = A + B + C – (sum of the pair overlaps) + all three + neither"],["Draw the diagram and fill it from the centre outwards."],"Using “A and B” as if it left out those in all three.",[
   q("40 students each take at least one of art, music and drama. 20 take art, 18 music and 15 drama. 6 take art and music, 5 take music and drama, and 4 take art and drama. How many take all three?","1|2|3|4|5","B","53 – 15 + x = 40."),
   q("Of 100 people, 10 own a cat, a dog and a bird, and 25 own a cat and a dog. How many own a cat and a dog but no bird?",null,"15","25 – 10.")])]),
 B("q-count","Counting","In how many ways can something happen?",["Ask one question: if I swap two, is it a new result? If yes, order matters."],[
  L("q-k-mult","The multiplication principle","Independent choices, one after another.",["Multiply the number of options at each step","“And” multiplies. “Or” adds"],["Draw a slot for each choice."],"Adding when you should multiply.",[
   q("A menu has 4 starters, 6 mains and 3 desserts. How many three-course meals are possible?","13|24|36|72|144","D","4 × 6 × 3."),
   q("How many 3-digit numbers have only odd digits, if digits may repeat?",null,"125","5 × 5 × 5.")],MR(149)),
  L("q-k-perm","Order matters","Arrangements, rankings and codes.",["n items in a row: n!","k of n in order: n × (n – 1) × … for k factors"],["Fill the slots one at a time, with one fewer option each time."],"Dividing when order does matter.",[
   q("In how many ways can 5 people stand in a line?","20|25|60|120|125","D","5!"),
   q("From 8 runners, in how many ways can gold, silver and bronze be awarded?","24|56|112|336|512","D","8 × 7 × 6.")]),
  L("q-k-comb","Order doesn't matter","Teams, committees and selections.",["n! ÷ (k!(n – k)!)","Choosing 2 of n: n(n – 1) ÷ 2","Choosing k to take = choosing n – k to leave"],["Count as if order mattered, then divide by k!."],"Using arrangements for a committee.",[
   q("How many teams of 2 can be chosen from 6 people?","12|15|18|30|36","B","6 × 5 ÷ 2."),
   q("A committee of 2 women and 1 man is chosen from 5 women and 4 men. How many committees are possible?","14|20|40|80|84","C","10 × 4.")]),
  L("q-k-res","Restrictions","“Must”, “cannot” and “next to”.",["Fill the most restricted slot first","Next to each other: tie them into one item, then multiply by their own orders","Not allowed: total – unwanted"],["Compare counting directly with counting the opposite."],"Forgetting to arrange the items inside the tied group.",[
   q("In how many ways can A, B, C, D and E stand in a line with A and B next to each other?","24|48|60|96|120","B","4! × 2."),
   q("How many 3-digit even numbers can be made from 1, 2, 3, 4, 5 with no digit repeated?",null,"24","Last digit first: 2 options, then 4 × 3.")])]),
 B("q-prob","Probability","How likely something is, from 0 to 1.",["Favourable ÷ total, when all results are equally likely."],[
  L("q-b-one","Single events","One draw, one roll, one pick.",["The probabilities of all outcomes add to 1","P(not A) = 1 – P(A)"],["Count the total first."],"Counting outcomes that aren't equally likely.",[
   q("A number from 1 to 20 is chosen at random. What is the probability that it is a multiple of 3 or 5?","7/20|2/5|9/20|1/2|11/20","C","6 + 4 – 1 (for 15) = 9."),
   q("Two dice are rolled. What is the probability that the sum is 7?","1/12|1/9|5/36|1/6|7/36","D","6 of the 36 pairs.")],
   {real:[real("4.13","Three outcomes cover everything, with probabilities p, p/2 and p/4. Find p.","D (4/7)","All outcomes add to 1.")],links:[["Official example with explanation","sample",24]]}),
  L("q-b-andor","And, or","Combining events.",["Independent, both happen: multiply","A or B: P(A) + P(B) – P(both)","Mutually exclusive: P(both) = 0"],["Decide: independent, exclusive, or neither?"],"Treating exclusive and independent as the same. Exclusive events can't both happen.",[
   q("A and B are independent with P(A) = 0.5 and P(B) = 0.4. What is the probability that A or B or both happen?","0.2|0.6|0.7|0.8|0.9","C","0.5 + 0.4 – 0.2."),
   q("A fair coin is flipped and a die is rolled. What is the probability of a head and a 6?",null,"1/12","½ × 1/6.")]),
  L("q-b-atl","At least one","Count the opposite.",["P(at least one) = 1 – P(none)"],["The words “at least one” should trigger this at once."],"Adding the chances for each try.",[
   q("A coin is flipped 3 times. What is the probability of at least one head?","1/2|2/3|3/4|7/8|1","D","1 – (½)³."),
   q("Two independent alarms each fail with probability 0.1. What is the probability that at least one works?",null,"0.99","1 – 0.1 × 0.1.")]),
  L("q-b-cond","Conditional, and without replacement","The total changes once you know something.",["Given B: use only the results where B is true","Not put back: one fewer each time"],["Write the new total before each step."],"Keeping the same denominator for the second draw.",[
   q("A bag has 5 red and 3 blue balls. Two are drawn without being put back. What is the probability that both are red?","5/14|25/64|5/8|5/16|15/28","A","5/8 × 4/7 = 20/56."),
   {...q("A student who plays sport is chosen at random. What is the probability that the student is in Year 1?","1/4|3/10|2/5|3/5|3/4","D","Only the 50 who play sport count: 30/50."),fig:tbl(["","Sport","No sport"],[["Year 1",30,20],["Year 2",20,30]])}])]),
 B("q-dist","Distributions","How values are spread across a population.",["Sketch the curve, mark the mean, and shade the part asked for."],[
  L("q-d-norm","The normal curve","The symmetric bell shape.",["About 68% within 1 standard deviation of the mean, 95% within 2","Half of the data is on each side of the mean","Split by halves: 34, 14 and 2 percent on each side"],["Turn the value into a number of standard deviations from the mean."],"Using it when the question doesn't say the data is normal.",[
   q("Heights are normally distributed with mean 170 and standard deviation 10. About what percent are above 180?","2%|14%|16%|32%|34%","C","Half of the 32% that lies outside one standard deviation."),
   qc("X is normally distributed with mean 50 and standard deviation 8.","The probability that X is between 50 and 58","The probability that X is between 58 and 66","A","About 34% against 14%.")],
   {real:[real("5.17","Bus times are normal with mean 35 and standard deviation 5. About what percent are under 40?","E (84%)","50% below the mean, plus 34%.")]}),
  L("q-d-exp","Random variables and expected value","The long-run average of something uncertain.",["Expected value = each value × its probability, added up"],["Make a two-row table: value and probability."],"Giving the most likely value instead of the average.",[
   q("A game pays $10 with probability 0.2 and $1 with probability 0.8. What is the average payout per game?","$2.20|$2.80|$5.50|$8.20|$11.00","B","2 + 0.8."),
   {...q("The table shows the number of cars per household. What is the mean number per household?",null,"1.3","0 × 0.2 + 1 × 0.4 + 2 × 0.3 + 3 × 0.1."),fig:tbl(["Cars","0","1","2","3"],[["Probability",0.2,0.4,0.3,0.1]])}])])]);

const QUANT={...B("quant","Quant","27 questions in 47 minutes, with an on-screen calculator: 12 in the first section, 15 in the second. The maths stops at about second-year school algebra: no trigonometry, no calculus, no proofs. The difficulty is in the wording, the traps and the clock.",[
"Read what is asked last: x, x + 2 or the percent change? Many wrong options are correct answers to a different question.",
"“Number” does not mean positive integer. Test zero, negatives, fractions and big values.",
"Stuck on letters? Put in easy numbers. Stuck on the algebra? Try the options.",
"Geometric figures are not necessarily drawn to scale. Graphs, number lines and coordinate planes are.",
"Estimate before you touch the calculator. It is slow and basic."],[Q_FORMATS,Q_ARITH,Q_ALG,Q_GEO,Q_DATA]),hue:"q"};
