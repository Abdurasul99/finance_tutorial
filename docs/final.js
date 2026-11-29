/* Ross, Fundamentals of Corporate Finance. Page numbers are printed textbook pages. */
(() => {
  const L = (...translations) => translations;
  const teams = [
    ['F6', L('Discounted cash flow', 'Дисконтирование денежных потоков', '할인현금흐름', 'Diskontlangan pul oqimi'), 'Ross ch. 6'],
    ['F7', L('Bonds and interest rates', 'Облигации и процентные ставки', '채권과 이자율', 'Obligatsiyalar va foiz stavkalari'), 'Ross ch. 7'],
    ['F8', L('Stock valuation', 'Оценка акций', '주식 가치평가', 'Aksiyalarni baholash'), 'Ross ch. 8'],
    ['F9', L('Investment criteria', 'Критерии инвестиций', '투자 기준', 'Investitsiya mezonlari'), 'Ross ch. 9'],
    ['F10', L('Project cash flows', 'Денежные потоки проекта', '프로젝트 현금흐름', 'Loyiha pul oqimlari'), 'Ross ch. 10'],
  ];
  const topics = [];
  const questions = [];
  const definitions = window.FINANCE_SYMBOLS;
  function add(id, group, page, title, meaning, steps, formula, keys, prompt, choices, answer, reason) {
    topics.push([id, 'F' + group, page, title, meaning, steps, formula]);
    definitions.topics[id] = keys;
    questions.push({ topic: id, prompt, choices, answer, reason });
  }

  const time = ['📅', '💵', '🧮', '✅'];
  const flow = (...values) => values.map((value, i) => [time[i], value]);
  add('multiple-pv', 6, '§6.1 · pp. 153–156', L('Present value of multiple payments','Приведённая стоимость нескольких платежей','여러 지급액의 현재가치','Bir necha to‘lovning joriy qiymati'),
    L('A machine saves $110 after one year and $121 after two. Bring each saving to today using its own date, then add the values. At 10%, each saving is worth $100 today.',
      'Станок экономит $110 через год и $121 через два года. Пересчитай каждую сумму на сегодня по её сроку, затем сложи. При ставке 10% обе суммы стоят сегодня по $100.',
      '기계로 1년 후 $110, 2년 후 $121을 절감합니다. 각각의 시점에 맞춰 현재가치를 구한 뒤 합산합니다. 할인율이 10%이면 각각 $100입니다.',
      'Uskuna 1 yildan so‘ng $110 va 2 yildan so‘ng $121 tejaydi. Har birini muddatiga mos diskontlab qo‘shing. 10% da har biri bugun $100 turadi.'),
    flow('t = 1 → $110 · t = 2 → $121', '$110 ÷ 1.10 = $100', '$121 ÷ 1.10² = $100', 'PV = $200'), 'PV = Σ CFₜ / (1 + r)ᵗ', ['PV','CFₜ','r','t (time)','Σ'],
    L('At 10%, what is $121 received in year 2 worth today?','При 10% сколько сегодня стоят $121, полученные через два года?','10%에서 2년 뒤 $121의 현재가치는?','10% da 2 yildan keyingi $121 bugun qancha?'),
    ['$100','$110','$121','$133.10'], 0, '$121 ÷ 1.10² = $100');

  add('annuity', 6, '§6.2 · pp. 157–165', L('Annuity and perpetuity','Аннуитет и бессрочные платежи','연금과 영구연금','Annuitet va muddatsiz to‘lov'),
    L('A warehouse lease pays $100 at each year-end for three years. Equal payments for a fixed number of periods form an annuity. If payments continue forever from next year, the stream is a perpetuity and its value is C/r.',
      'Аренда склада приносит $100 в конце каждого года три года подряд. Равные платежи в течение заданного срока — аннуитет. Если платежи идут бессрочно начиная со следующего года, стоимость потока равна C/r.',
      '창고 임대료 $100을 3년간 매년 말 받습니다. 정해진 기간 동안 같은 금액을 받으면 연금입니다. 내년부터 영원히 받는다면 영구연금이고 가치는 C/r입니다.',
      'Ombor ijarasi 3 yil davomida har yil oxirida $100 beradi. Muddatli teng to‘lovlar annuitetdir. Keyingi yildan boshlab cheksiz davom etsa, uning qiymati C/r.'),
    flow('t = 1, 2, 3 → $100', '1 − 1.10⁻³ = 0.248685…', '$100 × 0.248685… ÷ 0.10', 'PV = $248.69'), 'PV = C × [1 − (1 + r)⁻ⁿ] / r', ['PV','C','r','n'],
    L('What is the value of $100 every year forever, starting next year, at 10%?','Сколько стоит бессрочный поток по $100 в год начиная со следующего года при 10%?','10%에서 내년부터 매년 $100의 영구연금 가치는?','10% da keyingi yildan har yili cheksiz $100 qiymati qancha?'),
    ['$100','$248.69','$1,000','$1,100'], 2, '$100 ÷ 0.10 = $1,000');

  add('effective-rate', 6, '§6.3 · pp. 168–171', L('APR and effective annual rate','Номинальная и эффективная годовая ставка','명목 연이율과 실효 연이율','Nominal va samarali yillik stavka'),
    L('A 12% nominal APR with monthly compounding applies 1% every month. Each month’s interest becomes part of the balance. EAR measures the total growth over one year.',
      'При номинальных 12% годовых с ежемесячным начислением ставка за месяц равна 1%. Каждый месяц проценты прибавляются к остатку. EAR показывает общий прирост за год.',
      '월복리 명목 연이율 12%는 한 달에 1%입니다. 이자가 매월 잔액에 합쳐집니다. EAR은 1년 동안 잔액이 늘어난 비율입니다.',
      'Oyma-oy murakkab foizli 12% nominal stavka oyiga 1% beradi. Foiz har oy balansga qo‘shiladi. EAR bir yillik jami o‘sishni ko‘rsatadi.'),
    flow('APR = 12% · m = 12', '12% ÷ 12 = 1%', '1.01¹² − 1 = 0.126825…', 'EAR ≈ 12.68%'), 'EAR = (1 + APR/m)ᵐ − 1', ['EAR','APR','m'],
    L('What is the EAR for a nominal 10% APR compounded twice a year?','Какова эффективная годовая ставка при номинальной ставке 10% и двух начислениях в год?','반기 복리 명목 10%의 실효 연이율은?','Yiliga ikki marta hisoblangan nominal 10% uchun EAR qancha?'),
    ['5%','10%','10.25%','20%'], 2, '1.05² − 1 = 10.25%');

  add('bond-coupon', 7, '§7.1 · pp. 196–200', L('Coupon bond price','Цена купонной облигации','이표채 가격','Kuponli obligatsiya narxi'),
    L('A two-year bond pays $50 each year and repays $1,000 of face value at maturity. At year 2 the investor receives both the final coupon and the principal. Discount the total for each date at the market yield.',
      'Двухлетняя облигация платит $50 ежегодно и возвращает номинал $1 000 в конце срока. Во второй год инвестор получает и купон, и номинал. Дисконтируй платёж каждой даты по рыночной доходности.',
      '2년 만기 채권은 매년 $50을 지급하고 만기에 액면 $1,000을 갚습니다. 2년 차에는 이표와 원금을 함께 받습니다. 각 지급액을 시장수익률로 할인합니다.',
      'Ikki yillik obligatsiya har yili $50 to‘laydi va muddat oxirida $1,000 nominalni qaytaradi. Ikkinchi yilda kupon ham, nominal ham keladi. Har bir to‘lovni bozor daromadliligida diskontlang.'),
    flow('t = 1 → $50', 't = 2 → $1,050', 'r = 6% · $50/1.06 + $1,050/1.06²', 'B₀ ≈ $981.67'), 'B₀ = Σ C / (1 + r)ᵗ + F / (1 + r)ⁿ', ['B₀','C','F','r','n','t (time)','Σ'],
    L('A $1,000 bond pays a 5% annual coupon. Its market yield is 5%. What is its price?','Облигация номиналом $1 000 платит годовой купон 5%. Рыночная доходность 5%. Какова цена?','액면 $1,000인 채권의 연 쿠폰율과 시장수익률이 모두 5%입니다. 가격은?','$1,000 nominal obligatsiya kuponi va bozor daromadliligi bir xil — 5%. Narx qancha?'),
    ['$50','$950','$1,000','$1,050'], 2, 'C / F = r → B₀ = F = $1,000');

  add('fisher', 7, '§7.6 · pp. 223–225', L('Real rate and inflation','Реальная ставка и инфляция','실질이자율과 인플레이션','Real stavka va inflyatsiya'),
    L('The nominal rate measures growth in money. The real rate measures growth in what that money can buy. Divide the nominal growth factor by the price growth factor to remove inflation.',
      'Номинальная ставка показывает рост суммы денег. Реальная ставка показывает рост покупательной способности. Чтобы учесть инфляцию, раздели коэффициент роста денег на коэффициент роста цен.',
      '명목이자율은 금액의 증가율이고 실질이자율은 구매력의 증가율입니다. 명목 증가 배율을 물가 상승 배율로 나눕니다.',
      'Nominal stavka pul miqdori o‘sishini, real stavka xarid quvvati o‘sishini bildiradi. Pul o‘sish koeffitsientini narx o‘sish koeffitsientiga bo‘ling.'),
    flow('rₙ = 8% · h = 3%', '1 + rᵣ = 1.08 ÷ 1.03', 'rᵣ = 0.048543…', 'rᵣ ≈ 4.85%'), 'rᵣ = (1 + rₙ) / (1 + h) − 1', ['rᵣ','rₙ','h'],
    L('Nominal interest is 6% and prices rise 2%. What is the real interest rate?','Номинальная ставка 6%, цены растут на 2%. Чему равна реальная ставка?','명목 6%, 물가상승률 2%입니다. 실질이자율은?','Nominal 6%, inflyatsiya 2%. Real stavka qancha?'),
    ['2.00%','3.92%','4.00%','8.12%'], 1, '1.06 / 1.02 − 1 ≈ 3.92%');

  add('stock-growth', 8, '§8.1 · pp. 242–245', L('Constant-growth dividend model','Модель дивидендов с постоянным ростом','일정성장 배당모형','Doimiy o‘suvchi dividend modeli'),
    L('A share just paid $2. If dividends grow by 4% per year, next year’s dividend is $2.08. Divide that next dividend by the gap between required return and growth. The required return must exceed growth.',
      'Акция только что принесла $2 дивидендов. При росте 4% следующий дивиденд составит $2,08. Раздели его на разницу между требуемой доходностью и ростом. Требуемая доходность должна быть выше роста.',
      '방금 배당 $2를 지급했습니다. 연 4% 성장하면 다음 배당은 $2.08입니다. 다음 배당을 요구수익률과 성장률의 차이로 나눕니다. 요구수익률은 성장률보다 커야 합니다.',
      'Aksiya hozir $2 dividend to‘ladi. Yiliga 4% o‘ssa, keyingi dividend $2.08. Uni talab etilgan daromad va o‘sish farqiga bo‘ling. Talab etilgan daromad o‘sishdan katta bo‘lsin.'),
    flow('D₀ = $2 · g = 4%', 'D₁ = $2 × 1.04 = $2.08', 'r − g = 10% − 4% = 6%', 'P₀ = $34.67'), 'P₀ = D₁ / (r − g)', ['P₀','D₁','r','g'],
    L('Next year’s dividend is $3, required return 11%, growth 5%. What is the price?','Следующий дивиденд $3, требуемая доходность 11%, рост 5%. Какова цена?','다음 배당 $3, 요구수익률 11%, 성장률 5%입니다. 가격은?','Keyingi dividend $3, talab etilgan daromad 11%, o‘sish 5%. Narx qancha?'),
    ['$27.27','$50','$52.50','$60'], 1, '$3 ÷ (0.11 − 0.05) = $50');

  add('stock-multiple', 8, '§8.1 · pp. 249–250', L('Stock valuation using P/E','Оценка акции по P/E','주가수익비율로 주식 평가','P/E orqali aksiyani baholash'),
    L('Suppose comparable firms trade at 12 times earnings. Apply that multiple to $4 of earnings per share to estimate a price of $48. Choose comparable firms with similar risk and growth.',
      'Допустим, акции сопоставимых компаний торгуются по цене в 12 годовых прибылей на акцию. При прибыли $4 на акцию получаем ориентир $48. Сопоставляй компании с близкими риском и ростом.',
      '유사 기업의 주가가 주당순이익의 12배라고 가정합니다. 주당순이익 $4에 적용하면 추정 가격은 $48입니다. 위험과 성장률이 비슷한 기업을 고릅니다.',
      'O‘xshash kompaniyalarda narx aksiya foydasidan 12 baravar. Aksiya foydasi $4 bo‘lsa, taxminiy narx $48. Xavfi va o‘sishi yaqin kompaniyalarni tanlang.'),
    flow('P/E = 12×', 'EPS = $4', '12 × $4 = $48'), 'P₀ ≈ (P/E) × EPS', ['P₀','P/E','EPS'],
    L('A firm earns $2.50 per share and peers trade at 16 times earnings. Estimate its share price.','Прибыль $2,50 на акцию, P/E аналогов равен 16. Оцени цену акции.','주당순이익 $2.50, 유사 기업 P/E 16배입니다. 주가 추정치는?','Aksiya foydasi $2.50, tengdoshlar P/E si 16. Narxni baholang.'),
    ['$16','$18.50','$32','$40'], 3, '16 × $2.50 = $40');

  add('payback', 9, '§§9.2–9.3 · pp. 277–282', L('Payback and discounted payback','Простой и дисконтированный срок окупаемости','회수기간과 할인회수기간','Oddiy va diskontlangan qoplanish muddati'),
    L('A $100 tool brings in $60 each year. After year 1, $40 remains to recover. If cash arrives evenly during year 2, $40/$60 of that year is needed. Discounted payback first discounts the cash flows.',
      'Инструмент стоит $100 и приносит по $60 в год. После первого года остаётся вернуть $40. Если деньги поступают равномерно, на это уйдёт $40/$60 второго года. Для дисконтированной окупаемости сначала приведи каждый поток к сегодняшней дате.',
      '장비에 $100을 쓰고 매년 $60을 받습니다. 1년 후 $40이 남습니다. 2년 차에 균등하게 들어오면 그해의 $40/$60이 필요합니다. 할인회수기간은 먼저 현금흐름을 할인합니다.',
      'Uskuna $100 turadi va har yili $60 keltiradi. Birinchi yildan keyin $40 qoladi. Ikkinchi yilda tushum bir tekis bo‘lsa, yilning $40/$60 qismi kerak. Diskontlangan usul pul oqimini avval diskontlaydi.'),
    flow('t = 0 → −$100', 't = 1 → −$40', '$40 ÷ $60 = 0.6667…', L('1.67 years','1,67 года','1.67년','1,67 yil')),
    'Payback = Y + U / Cₙₑₓₜ', ['Y','U','Cₙₑₓₜ'],
    L('A $90 project pays $30 per year. What is its simple payback?','Проект стоит $90 и приносит $30 в год. Каков простой срок окупаемости?','$90 프로젝트가 매년 $30을 벌면 단순 회수기간은?','$90 loyiha har yili $30 beradi. Oddiy qoplanish muddati qancha?'),
    [L('1 year','1 год','1년','1 yil'),L('2 years','2 года','2년','2 yil'),L('3 years','3 года','3년','3 yil'),L('4 years','4 года','4년','4 yil')], 2, '$90 ÷ $30 = 3');

  add('irr', 9, '§9.5 · pp. 285–294', L('Internal rate of return','Внутренняя норма доходности','내부수익률','Ichki daromadlilik normasi'),
    L('IRR is the rate at which NPV equals zero. A $200 machine that returns $230 in one year has a 15% IRR. For a standalone project with a single initial outlay followed by inflows, compare IRR with the required return. Use NPV to rank mutually exclusive projects.',
      'IRR — ставка, при которой NPV равна нулю. Станок за $200 с поступлением $230 через год даёт IRR 15%. Для самостоятельного проекта с одним начальным расходом и последующими поступлениями сравни IRR с требуемой доходностью. Взаимоисключающие проекты ранжируй по NPV.',
      'IRR은 NPV가 0인 할인율입니다. 장비에 $200을 써서 1년 후 $230을 받으면 IRR은 15%입니다. 선지출 후 유입이 이어지는 독립 프로젝트에서는 요구수익률과 비교합니다. 상호 배타적 프로젝트는 NPV로 순위를 정합니다.',
      'IRR — NPVni nol qiladigan stavka. $200 uskuna bir yilda $230 qaytarsa, IRR 15%. Mustaqil loyihada avval chiqim, so‘ng tushum bo‘lsa IRRni talab etilgan daromad bilan solishtiring. Muqobil loyihalarni NPV bilan taqqoslang.'),
    flow('t = 0 → −$200', 't = 1 → +$230', '−$200 + $230/(1 + IRR) = 0', 'IRR = 15%'), '0 = Σ CFₜ / (1 + IRR)ᵗ', ['CFₜ','IRR','t (time)','Σ'],
    L('A project costs $100 and returns $112 in one year. What is its IRR?','Проект стоит $100 и даёт $112 через год. Чему равна IRR?','$100을 투자해 1년 뒤 $112를 받습니다. IRR은?','Loyiha $100 turadi, 1 yildan keyin $112 beradi. IRR qancha?'),
    ['6%','10%','11.2%','12%'], 3, '$112 / $100 − 1 = 12%');

  add('profitability', 9, '§9.6 · pp. 296–297', L('Profitability index','Индекс прибыльности','수익성지수','Rentabellik indeksi'),
    L('If an upgrade costs $100 now and the present value of later cash flows is $125, each dollar invested buys $1.25 in present value. With one initial outlay, a profitability index above 1 means positive NPV.',
      'Если модернизация стоит $100 сегодня, а приведённая стоимость будущих потоков $125, каждый вложенный доллар даёт $1,25 приведённой стоимости. При одном начальном вложении индекс выше 1 означает положительную NPV.',
      '설비 개선에 지금 $100이 들고 미래 흐름의 현재가치가 $125라면 투자 $1당 현재가치 $1.25를 얻습니다. 초기 지출이 한 번이면 PI가 1보다 클 때 NPV는 양수입니다.',
      'Yangilash bugun $100 turadi va kelgusi oqimlar bugun $125 qiymatga ega. Har bir $1 sarmoya $1.25 qiymat beradi. Bitta boshlang‘ich xarajatda PI 1 dan katta bo‘lsa, NPV musbat.'),
    flow('I₀ = $100', 'PV = $125', 'PI = $125 ÷ $100', 'PI = 1.25'), 'PI = PV / I₀', ['PI','PV','I₀'],
    L('Present value of future cash flows is $80 and the project costs $100. What is its profitability index?','Приведённая стоимость будущих потоков $80, вложение $100. Каков индекс прибыльности?','미래 흐름의 현재가치 $80, 초기 비용 $100입니다. PI는?','Kelgusi oqimlar joriy qiymati $80, loyiha narxi $100. PI qancha?'),
    ['0.80','1.20','1.25','20'], 0, '$80 ÷ $100 = 0.80');

  add('incremental', 10, '§10.2 · pp. 314–316', L('Incremental cash flows','Приростные денежные потоки','증분현금흐름','Qo‘shimcha pul oqimlari'),
    L('Compare cash flow with and without the project. A fee you already paid is a sunk cost. Rent you would give up by using your own space is an opportunity cost and belongs in the calculation.',
      'Сравни денежные потоки с проектом и без него. Уже оплаченная экспертиза — невозвратные затраты. Аренда, которую компания потеряет, заняв своё помещение, — альтернативные издержки. Их нужно учесть.',
      '프로젝트를 할 때와 안 할 때의 현금흐름을 비교합니다. 이미 낸 조사비는 매몰비용입니다. 보유 공간을 쓰면서 포기하는 임대료는 기회비용으로 계산에 포함합니다.',
      'Loyiha bor va yo‘q holatlardagi pul oqimini taqqoslang. Avval to‘langan tadqiqot haqi qaytmas xarajat. O‘z binosidan foydalanib voz kechilgan ijara daromadi muqobil xarajatdir va hisobga kiradi.'),
    flow('+$30,000', '−$6,000', '$30,000 − $6,000', '+$24,000'), 'ΔCF = CFwith − CFwithout', ['ΔCF','CFwith','CFwithout'],
    L('A project adds $30,000 in annual cash flow before the firm gives up $6,000 in rent. It already paid $2,000 for a study. Ignore taxes. What is the annual incremental cash flow?',
      'Проект добавляет $30 000 в год до учёта потерянной аренды $6 000. Компания уже заплатила $2 000 за исследование. Налоги не учитывай. Каков годовой прирост потока?',
      '프로젝트의 연간 현금 유입은 포기한 임대료 $6,000을 빼기 전 $30,000입니다. 조사비 $2,000은 이미 냈습니다. 세금을 무시하면 연간 증분은?',
      'Loyiha yo‘qotiladigan ijara $6,000 dan oldin yiliga $30,000 qo‘shadi. Tadqiqot uchun $2,000 allaqachon to‘langan. Soliqsiz yillik qo‘shimcha oqim qancha?'),
    ['$22,000','$24,000','$28,000','$30,000'], 1, '$30,000 − $6,000 = $24,000');

  add('project-ocf', 10, '§10.5 · pp. 329–331', L('Operating cash flow and tax shield','Операционный поток и налоговый щит','영업현금흐름과 절세효과','Operatsion oqim va soliq qalqoni'),
    L('A project has $100 of sales, $60 of cash costs and $10 of depreciation. Depreciation reduces taxable profit to $30. At a 25% tax rate, cash taxes are $7.50, so the operation generates $32.50 in cash.',
      'Выручка проекта $100, денежные расходы $60, амортизация $10. Амортизация снижает налогооблагаемую прибыль до $30. При ставке 25% налог равен $7,50, поэтому операционный денежный поток составляет $32,50.',
      '매출 $100, 현금 비용 $60, 감가상각 $10입니다. 감가상각으로 과세이익이 $30이 됩니다. 세율 25%에서 현금 세금은 $7.50이고 영업 현금흐름은 $32.50입니다.',
      'Savdo $100, naqd xarajat $60, eskirish $10. Eskirish soliqqa tortiladigan foydani $30 ga tushiradi. Soliq 25% bo‘lsa, $7.50 to‘lanadi va operatsion oqim $32.50 bo‘ladi.'),
    flow('$100 − $60 − $10 = $30', 'Taxes = $30 × 25% = $7.50', '$100 − $60 − $7.50', 'OCF = $32.50'), 'OCF = (S − K) × (1 − T) + Dep × T', ['OCF','S (sales)','K','T (tax)','Dep'],
    L('Sales are $150, cash costs $90, depreciation $20 and tax 25%. What is OCF?','Выручка $150, денежные расходы $90, амортизация $20, налог 25%. Каков операционный поток?','매출 $150, 현금 비용 $90, 감가상각 $20, 세율 25%입니다. OCF는?','Savdo $150, naqd xarajat $90, eskirish $20 va soliq 25%. OCF qancha?'),
    ['$30','$40','$50','$60'], 2, '($150 − $90) × 0.75 + $20 × 0.25 = $50');

  add('project-timeline', 10, '§§10.3–10.4 · pp. 317–328', L('Working capital and project cash flow','Оборотный капитал и денежный поток проекта','운전자본과 프로젝트 현금흐름','Aylanma kapital va loyiha oqimi'),
    L('A line costs $500 and ties up $50 in inventory. Initial cash flow is −$550. If the line generates $300 of operating cash in its final year and releases the $50, that year’s cash flow is $350 before any equipment resale.',
      'Линия стоит $500 и требует вложить $50 в запасы. Начальный поток −$550. Если в последний год линия даёт $300 операционного потока и высвобождает запасы на $50, итоговый поток равен $350 без учёта продажи оборудования.',
      '생산라인에 $500을 쓰고 재고에 $50이 묶입니다. 초기 흐름은 −$550입니다. 마지막 해에 영업현금 $300과 재고 회수 $50이 들어오면 장비 처분 전 흐름은 $350입니다.',
      'Liniya $500 turadi, zaxiraga $50 bog‘lanadi. Boshlang‘ich oqim −$550. Oxirgi yil operatsion oqim $300 va zaxira qaytishi $50 bo‘lsa, uskuna sotilishidan oldin oqim $350.'),
    flow('t = 0 → −$500 − $50', 't = 0 → −$550', 'ΔNWC = −$50', 'CF = $300 − (−$50) = $350'), 'CF = OCF − ΔNWC − CapEx', ['CF','OCF','ΔNWC','CapEx'],
    L('In its final year a project has OCF $400, releases $80 of working capital and has no equipment cash flow. What is its total cash flow?',
      'В последний год операционный поток $400, высвобождается $80 оборотного капитала, поступлений или расходов по оборудованию нет. Каков итоговый поток?',
      '마지막 해 OCF $400, 운전자본 회수 $80, 장비 현금흐름 없음입니다. 총 현금흐름은?',
      'Oxirgi yilda OCF $400, aylanma kapitaldan $80 qaytadi, uskuna oqimi yo‘q. Jami oqim qancha?'),
    ['$320','$400','$480','$520'], 2, '$400 − (−$80) = $480');

  Object.assign(definitions.glossary, {
    'CFₜ': L('Net cash flow at date t','Чистый денежный поток в момент t','시점 t의 순현금흐름','t davridagi sof pul oqimi'),
    't (time)': L('Number of periods from today to the payment','Число периодов от сегодня до платежа','오늘부터 지급일까지의 기간 수','Bugundan to‘lovgacha davrlar soni'),
    'Σ': L('Add the terms for all payment dates','Сложить слагаемые по всем датам','모든 지급 시점의 항을 합산','Barcha to‘lov davrlari hadlarini qo‘shish'),
    C: L('Level periodic payment or coupon','Равный периодический платёж или купон','정액 정기 지급액 또는 이표','Davriy teng to‘lov yoki kupon'),
    n: L('Number of periods in the investment','Число периодов в расчёте','투자 기간 수','Investitsiya davrlari soni'),
    EAR: L('Effective annual rate','Эффективная годовая ставка','실효 연이율','Samarali yillik stavka'),
    APR: L('Quoted nominal annual percentage rate','Номинальная годовая ставка','표시 명목 연이율','Nominal yillik foiz stavkasi'),
    m: L('Compounding periods per year','Число начислений процентов за год','연간 복리 횟수','Yillik foiz hisoblash soni'),
    'B₀': L('Bond price today','Цена облигации сегодня','오늘 채권 가격','Bugungi obligatsiya narxi'),
    F: L('Face value returned at maturity','Номинал к выплате при погашении','만기 상환 액면가','Muddat oxirida qaytariladigan nominal'),
    'rᵣ': L('Real interest rate','Реальная процентная ставка','실질이자율','Real foiz stavkasi'),
    'rₙ': L('Nominal interest rate','Номинальная процентная ставка','명목이자율','Nominal foiz stavkasi'),
    h: L('Inflation rate','Темп инфляции','물가상승률','Inflyatsiya sur’ati'),
    'P₀': L('Estimated share price today','Оценка сегодняшней цены акции','현재 주가 추정치','Bugungi aksiya narxi bahosi'),
    'D₁': L('Dividend in the next period','Дивиденд в следующем периоде','다음 기간 배당','Keyingi davr dividendi'),
    g: L('Dividend growth rate per period','Темп роста дивидендов за период','기간당 배당 성장률','Davriy dividend o‘sish sur’ati'),
    Y: L('Full years before recovering the investment','Полные годы до окупаемости','회수 직전까지의 정수 연수','Qoplanishdan oldingi to‘liq yillar'),
    U: L('Amount still unrecovered after Y years','Сумма, которую осталось вернуть через Y лет','Y년 뒤 미회수 금액','Y yildan keyin qoplanmagan summa'),
    'Cₙₑₓₜ': L('Cash inflow in the following year, assumed steady during that year','Поступления следующего года при равномерном получении в течение года','다음 해 현금 유입액, 연중 균등하다고 가정','Keyingi yil tushumi, yil davomida bir tekis deb olinadi'),
    'ΔCF': L('Change in cash flow caused by the project','Изменение денежного потока из-за проекта','프로젝트로 인한 현금흐름 변화','Loyiha sababli pul oqimi o‘zgarishi'),
    CFwith: L('Cash flow for the period with the project','Денежный поток за период с проектом','프로젝트가 있을 때 기간 현금흐름','Loyiha bilan davr pul oqimi'),
    CFwithout: L('Cash flow for the same period without the project','Денежный поток за тот же период без проекта','프로젝트가 없을 때 같은 기간 현금흐름','Loyihasiz ayni davr pul oqimi'),
    IRR: L('Discount rate that makes NPV zero','Ставка, при которой NPV равна нулю','NPV를 0으로 만드는 할인율','NPVni nol qiladigan diskont stavkasi'),
    PI: L('Profitability index','Индекс прибыльности','수익성지수','Rentabellik indeksi'),
    'I₀': L('Upfront investment as a positive amount','Начальное вложение как положительная сумма','양수로 표시한 초기 투자액','Musbat miqdordagi boshlang‘ich sarmoya'),
    OCF: L('Operating cash flow','Операционный денежный поток','영업현금흐름','Operatsion pul oqimi'),
    'S (sales)': L('Sales revenue','Выручка от продаж','매출액','Savdo tushumi'),
    K: L('Cash operating costs','Денежные операционные расходы','현금 영업비용','Naqd operatsion xarajatlar'),
    'T (tax)': L('Tax rate on operating profit','Ставка налога на операционную прибыль','영업이익 세율','Operatsion foyda solig‘i stavkasi'),
    Dep: L('Depreciation expense','Амортизация','감가상각비','Eskirish xarajati'),
    CF: L('Net project cash flow','Чистый денежный поток проекта','프로젝트 순현금흐름','Loyihaning sof pul oqimi'),
    'ΔNWC': L('Increase in net working capital during the period','Прирост чистого оборотного капитала за период','기간의 순운전자본 증가액','Davr ichida sof aylanma kapital o‘sishi'),
    CapEx: L('Net spending on equipment and other fixed assets','Чистые расходы на оборудование и другие основные средства','장비 등 고정자산 순지출','Uskuna va asosiy vositalarga sof xarajat'),
  });
  window.FINANCE_FINAL = {
    teams, topics, questions,
    label: L('Final','Final','기말 대비','Final'),
    heading: L('Final exam preparation','Подготовка к финалу','기말고사 준비','Yakuniy imtihonga tayyorgarlik'),
    intro: L('Practice with selected topics from Ross chapters 6–10. Each lesson has an example and a checkpoint.',
      'Тренировка по избранным темам глав 6–10 Ross. В каждом уроке есть пример и проверочный вопрос.',
      'Ross 6~10장의 핵심 주제를 연습합니다. 각 수업에는 예시와 확인 문제가 있습니다.',
      'Ross kitobining 6–10-boblaridan tanlangan mavzular. Har darsda misol va tekshiruv savoli bor.'),
    question: L('Final practice question','Тренировочный вопрос Final','기말 연습 문제','Yakuniy mashq savoli'),
    exam: L('Timed final · 20 min','Пробный финал · 20 мин','기말 모의시험 · 20분','Namunaviy final · 20 daq'),
  };
})();
